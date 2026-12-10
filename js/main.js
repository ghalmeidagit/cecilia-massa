/**
 * Interatividade principal do portfólio bilíngue de Cecília Massa.
 */
(function () {
  "use strict";

  const state = {
    lang: "pt",
    bioTab: "short",
    seasonFilter: "2026",
    repTab: "opera",
    galleryFilter: "all",
    lightboxIndex: 0,
    filteredGallery: []
  };

  try {
    const saved = localStorage.getItem("cecilia_lang");
    if (saved === "pt" || saved === "en") state.lang = saved;
  } catch (_) {}

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function applyStaticTranslations() {
    const dict = window.I18N_DATA[state.lang];
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    document.title = dict.meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    $$("[data-i18n]").forEach((el) => {
      const val = getNested(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    // Placeholders and labels
    $("#f-name").placeholder = dict.contact.form.namePlaceholder;
    $("#f-org").placeholder = dict.contact.form.orgPlaceholder;
    $("#f-email").placeholder = dict.contact.form.emailPlaceholder;
    $("#f-message").placeholder = dict.contact.form.messagePlaceholder;

    // Subject options
    const subjectSelect = $("#f-subject");
    const prevIdx = subjectSelect.selectedIndex >= 0 ? subjectSelect.selectedIndex : 0;
    subjectSelect.innerHTML = dict.contact.form.subjects
      .map((label) => `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`)
      .join("");
    if (prevIdx < subjectSelect.options.length) subjectSelect.selectedIndex = prevIdx;

    // Language toggle buttons
    $$(".lang-btn, .lang-btn-footer").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", String(active));
    });

    // Contact config bindings
    const cfg = window.SITE_CONFIG.contact;
    const emailLink = $("#contact-email-link");
    emailLink.textContent = cfg.email;
    emailLink.href = `mailto:${cfg.email}`;
    $("#drawer-email").textContent = cfg.email;

    const instaLink = $("#contact-instagram-link");
    instaLink.textContent = cfg.instagramHandle;
    instaLink.href = cfg.instagram;
    $("#drawer-instagram").textContent = cfg.instagramHandle;
    $("#drawer-instagram").href = cfg.instagram;
    $("#contact-location").textContent = cfg.location[state.lang];
  }

  function renderVenues() {
    const items = window.I18N_DATA[state.lang].venuesStrip.items;
    $("#venues-list").innerHTML = items
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  function renderBio() {
    const bio = window.I18N_DATA[state.lang].bio;
    const panel = $("#bio-panel");

    $$("[data-bio-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-bio-tab") === state.bioTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (state.bioTab === "education") {
      panel.innerHTML = `<ul class="edu-list">${bio.educationItems
        .map(
          (item) => `
          <li class="edu-item">
            <span class="edu-year">${escapeHtml(item.year)}</span>
            <div>
              <h3 class="edu-title">${escapeHtml(item.title)}</h3>
              <p class="edu-detail">${escapeHtml(item.detail)}</p>
            </div>
          </li>`
        )
        .join("")}</ul>`;
    } else {
      const paragraphs = state.bioTab === "full" ? bio.fullParagraphs : bio.shortParagraphs;
      panel.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
  }

  function renderSeason() {
    const season = window.I18N_DATA[state.lang].season;
    $("#featured-program-list").innerHTML = season.featuredProgram
      .map(
        (entry) => `
        <li>
          <strong>${escapeHtml(entry.composer)}</strong>
          <span>${escapeHtml(entry.work)}</span>
        </li>`
      )
      .join("");

    $$("[data-season-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-season-filter") === state.seasonFilter);
    });

    const items = state.seasonFilter === "2026" ? season.items2026 : season.itemsHistory;
    $("#season-ledger").innerHTML = items
      .map(
        (item) => `
        <article class="ledger-row">
          <span class="ledger-date">${escapeHtml(item.date)}</span>
          <div>
            <h3 class="ledger-title">${escapeHtml(item.title)}</h3>
            <p class="ledger-role">${escapeHtml(item.role)}</p>
            <p class="ledger-venue">${escapeHtml(item.venue)}</p>
          </div>
        </article>`
      )
      .join("");
  }

  function renderRepertoire() {
    const rep = window.I18N_DATA[state.lang].repertoire;
    $$("[data-rep-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-rep-tab") === state.repTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const rows = rep[state.repTab] || [];
    $("#repertoire-list").innerHTML = rows
      .map(
        (row) => `
        <div class="repertoire-row">
          <span class="rep-composer">${escapeHtml(row.composer)}</span>
          <span class="rep-work">${escapeHtml(row.work)}</span>
          <span class="rep-context">${escapeHtml(row.context)}</span>
        </div>`
      )
      .join("");
  }

  function renderMedia() {
    const mediaText = window.I18N_DATA[state.lang].media;
    const cfg = window.SITE_CONFIG;

    $("#video-grid").innerHTML = cfg.videos
      .map((v) => {
        const hasVideo = Boolean(v.youtubeId && v.youtubeId.trim());
        const badgeLabel = hasVideo ? mediaText.videoBadgeReady : mediaText.videoBadgePending;
        return `
          <button type="button" class="video-card" data-video-id="${escapeHtml(v.id)}">
            <div class="video-thumb">
              <img src="${escapeHtml(v.posterImage)}" alt="${escapeHtml(v.work)} — ${escapeHtml(v.composer)}" decoding="async" />
              <div class="video-thumb-scrim">
                <span class="play-circle" aria-hidden="true"><span class="play-triangle"></span></span>
              </div>
              <span class="video-badge ${hasVideo ? "ready" : ""}">${escapeHtml(badgeLabel)}</span>
            </div>
            <div class="video-meta">
              <span class="video-composer">${escapeHtml(v.composer)} · ${escapeHtml(v.year)}</span>
              <h4 class="video-work">${escapeHtml(v.work)}</h4>
              <p class="video-context">${escapeHtml(v.operaOrContext[state.lang])} · ${escapeHtml(v.venueOrStudio[state.lang])}</p>
            </div>
          </button>`;
      })
      .join("");

    $("#audio-ledger").innerHTML = cfg.audios
      .map((a) => {
        const hasAudio = Boolean(a.audioSrc && a.audioSrc.trim());
        const actionHtml = hasAudio
          ? `<audio class="audio-player" controls preload="none" src="${escapeHtml(a.audioSrc)}"></audio>`
          : `<span class="audio-status">${escapeHtml(mediaText.audioBadgePending)} · ${escapeHtml(a.duration)}</span>`;
        return `
          <div class="audio-row">
            <span class="audio-num">${escapeHtml(a.index)}</span>
            <div>
              <span class="audio-composer">${escapeHtml(a.composer)}</span>
              <span class="audio-title">${escapeHtml(a.title)}</span>
            </div>
            <span class="audio-details">${escapeHtml(a.details[state.lang])}</span>
            <div class="audio-action-cell">${actionHtml}</div>
          </div>`;
      })
      .join("");
  }

  function renderGallery() {
    const items = window.I18N_DATA[state.lang].gallery.items;
    $$("[data-gallery-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-gallery-filter") === state.galleryFilter);
    });

    state.filteredGallery =
      state.galleryFilter === "all" ? items : items.filter((item) => item.category === state.galleryFilter);

    $("#gallery-grid").innerHTML = state.filteredGallery
      .map((item, idx) => {
        const isWide = item.src.includes("palco-ufrj");
        const isPoster = item.src.includes("cartaz-") || item.src.includes("lopera");
        const classes = ["gallery-card", isWide ? "is-wide" : "", isPoster ? "is-poster" : ""]
          .filter(Boolean)
          .join(" ");
        return `
          <button type="button" class="${classes}" data-gallery-idx="${idx}">
            <div class="gallery-card-media">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" decoding="async" />
            </div>
            <div class="gallery-card-info">
              <span class="gallery-card-title">${escapeHtml(item.title)}</span>
              <span class="gallery-card-credit">${escapeHtml(item.credit)}</span>
            </div>
          </button>`;
      })
      .join("");

    const pressItems = window.I18N_DATA[state.lang].gallery.pressItems;
    $("#press-grid").innerHTML = pressItems
      .map(
        (p) => `
        <article class="press-card">
          <span class="press-source">${escapeHtml(p.source)}</span>
          <p class="press-quote">${escapeHtml(p.quote)}</p>
        </article>`
      )
      .join("");
  }

  function renderPressKitModal() {
    const pressText = window.I18N_DATA[state.lang].pressModal;
    $("#presskit-grid").innerHTML = window.SITE_CONFIG.pressKitPhotos
      .map(
        (photo) => `
        <div class="presskit-item">
          <img src="${escapeHtml(photo.file)}" alt="${escapeHtml(photo.label[state.lang])}" decoding="async" />
          <div class="presskit-item-body">
            <div>
              <strong>${escapeHtml(photo.label[state.lang])}</strong><br />
              <span>${escapeHtml(photo.credit)}</span>
            </div>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(photo.file)}" download>${escapeHtml(pressText.download)}</a>
          </div>
        </div>`
      )
      .join("");
  }

  function renderAll() {
    applyStaticTranslations();
    renderVenues();
    renderBio();
    renderSeason();
    renderRepertoire();
    renderMedia();
    renderGallery();
    renderPressKitModal();
  }

  function openLightbox(index) {
    if (!state.filteredGallery.length) return;
    state.lightboxIndex = (index + state.filteredGallery.length) % state.filteredGallery.length;
    const item = state.filteredGallery[state.lightboxIndex];
    $("#lightbox-img").src = item.src;
    $("#lightbox-img").alt = item.title;
    $("#lightbox-title").textContent = item.title;
    $("#lightbox-credit").textContent = item.credit;
    $("#lightbox-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openVideoModal(videoId) {
    const video = window.SITE_CONFIG.videos.find((v) => v.id === videoId);
    if (!video) return;
    const mediaText = window.I18N_DATA[state.lang].media;

    $("#media-modal-composer").textContent = `${video.composer} · ${video.year}`;
    $("#media-modal-title").textContent = video.work;
    $("#media-modal-context").textContent = `${video.operaOrContext[state.lang]} — ${video.venueOrStudio[state.lang]}`;

    const stage = $("#media-modal-stage");
    if (video.youtubeId && video.youtubeId.trim()) {
      const safeId = encodeURIComponent(video.youtubeId.trim());
      stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1" title="${escapeHtml(video.work)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      stage.innerHTML = `
        <div class="media-pending-box">
          <h4>${escapeHtml(mediaText.modalPendingTitle)}</h4>
          <p>${escapeHtml(mediaText.modalPendingText)}</p>
        </div>`;
    }
    $("#media-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $("#lightbox-modal").hidden = true;
    $("#media-modal").hidden = true;
    $("#presskit-modal").hidden = true;
    $("#media-modal-stage").innerHTML = "";
    document.body.style.overflow = "";
  }

  function toggleMobileDrawer(forceState) {
    const drawer = $("#mobile-drawer");
    const toggle = $("#menu-toggle");
    const isOpen = forceState !== undefined ? forceState : drawer.hidden;
    drawer.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindEvents() {
    // Language switcher
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-lang]");
      if (langBtn) {
        const nextLang = langBtn.getAttribute("data-lang");
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          try {
            localStorage.setItem("cecilia_lang", state.lang);
          } catch (_) {}
          renderAll();
        }
        return;
      }

      const bioTab = e.target.closest("[data-bio-tab]");
      if (bioTab) {
        state.bioTab = bioTab.getAttribute("data-bio-tab");
        renderBio();
        return;
      }

      const seasonBtn = e.target.closest("[data-season-filter]");
      if (seasonBtn) {
        state.seasonFilter = seasonBtn.getAttribute("data-season-filter");
        renderSeason();
        return;
      }

      const repBtn = e.target.closest("[data-rep-tab]");
      if (repBtn) {
        state.repTab = repBtn.getAttribute("data-rep-tab");
        renderRepertoire();
        return;
      }

      const galleryFilterBtn = e.target.closest("[data-gallery-filter]");
      if (galleryFilterBtn) {
        state.galleryFilter = galleryFilterBtn.getAttribute("data-gallery-filter");
        renderGallery();
        return;
      }

      const videoCard = e.target.closest("[data-video-id]");
      if (videoCard) {
        openVideoModal(videoCard.getAttribute("data-video-id"));
        return;
      }

      const galleryCard = e.target.closest("[data-gallery-idx]");
      if (galleryCard) {
        openLightbox(Number(galleryCard.getAttribute("data-gallery-idx")));
        return;
      }
    });

    // Copy bio
    $("#copy-bio-btn").addEventListener("click", () => {
      const bio = window.I18N_DATA[state.lang].bio;
      const text =
        state.bioTab === "education"
          ? bio.educationItems.map((i) => `${i.year} — ${i.title}: ${i.detail}`).join("\n")
          : (state.bioTab === "full" ? bio.fullParagraphs : bio.shortParagraphs).join("\n\n");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(bio.copiedToast));
      }
    });

    // Copy email
    $("#copy-email-btn").addEventListener("click", () => {
      const email = window.SITE_CONFIG.contact.email;
      const msg = window.I18N_DATA[state.lang].contact.emailCopied;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => showToast(msg));
      }
    });

    // Press kit modal triggers
    const openPressKit = () => {
      $("#presskit-modal").hidden = false;
      document.body.style.overflow = "hidden";
    };
    $("#open-presskit-btn").addEventListener("click", openPressKit);
    $("#contact-presskit-btn").addEventListener("click", openPressKit);

    // Close modals
    $("#lightbox-close").addEventListener("click", closeAllModals);
    $("#media-modal-close").addEventListener("click", closeAllModals);
    $("#presskit-close").addEventListener("click", closeAllModals);
    ["#lightbox-modal", "#media-modal", "#presskit-modal"].forEach((id) => {
      $(id).addEventListener("click", (e) => {
        if (e.target === $(id)) closeAllModals();
      });
    });

    // Lightbox navigation
    $("#lightbox-prev").addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    $("#lightbox-next").addEventListener("click", () => openLightbox(state.lightboxIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        if (!$("#mobile-drawer").hidden) toggleMobileDrawer(false);
      }
      if (!$("#lightbox-modal").hidden) {
        if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
        if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
      }
    });

    // Mobile drawer
    $("#menu-toggle").addEventListener("click", () => toggleMobileDrawer());
    $$(".mobile-nav a").forEach((link) => {
      link.addEventListener("click", () => toggleMobileDrawer(false));
    });

    // Contact form mailto submission
    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const formCopy = window.I18N_DATA[state.lang].contact.form;
      const feedback = $("#form-feedback");
      const name = $("#f-name").value.trim();
      const org = $("#f-org").value.trim();
      const email = $("#f-email").value.trim();
      const subject = $("#f-subject").value;
      const message = $("#f-message").value.trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || !message) {
        feedback.textContent = formCopy.errorRequired;
        feedback.classList.add("error");
        return;
      }

      feedback.classList.remove("error");
      feedback.textContent = formCopy.success;

      const body = [
        `Nome: ${name}`,
        org ? `Instituição: ${org}` : null,
        `E-mail: ${email}`,
        "",
        message
      ]
        .filter(Boolean)
        .join("\n");

      const mailto = `mailto:${window.SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        `[Site Cecília Massa] ${subject}`
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });

    // Header scroll shadow & active nav link
    window.addEventListener(
      "scroll",
      () => {
        $("#site-header").classList.toggle("scrolled", window.scrollY > 24);
      },
      { passive: true }
    );
  }

  renderAll();
  bindEvents();
})();
