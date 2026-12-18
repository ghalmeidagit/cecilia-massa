/**
 * Interatividade principal do portfólio bilíngue de Cecília Massa.
 */
(function () {
  "use strict";

  const state = {
    lang: "pt",
    repTab: "opera"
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

    // Accessible image alt & aria-label updates
    $("#hero-photo").alt = dict.hero.photoAlt;
    $("#bio-photo").alt = dict.bio.photoAlt;
    $("#contact-photo").alt = dict.contact.photoAlt;

    $("#main-nav").setAttribute("aria-label", dict.nav.mainNavLabel);
    $("#mobile-nav").setAttribute("aria-label", dict.nav.mobileNavLabel);
    $("#repertoire-tabs").setAttribute("aria-label", dict.nav.repertoireTabsLabel);

    const drawerOpen = !$("#mobile-drawer").hidden;
    $("#menu-toggle").setAttribute("aria-label", drawerOpen ? dict.nav.menuClose : dict.nav.menuOpen);
    $("#lightbox-modal").setAttribute("aria-label", dict.nav.lightboxLabel);
    $$("#lightbox-close, #media-modal-close, #presskit-close").forEach((btn) => {
      btn.setAttribute("aria-label", dict.nav.closeModal);
    });

    // Language toggle buttons
    $$(".lang-btn, .lang-btn-footer").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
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

  function renderHighlights() {
    const blocks = window.I18N_DATA[state.lang].highlights || [];
    $("#highlights-root").innerHTML = blocks
      .map((block) => {
        const themeClass = block.theme === "light" ? "theme-light" : "theme-dark";
        if (block.pattern === "A") {
          const posClass = block.captionPosition === "top-left" ? " caption-top-left" : "";
          const imgStyle = block.objectPosition
            ? ` style="object-position: ${escapeHtml(block.objectPosition)};"`
            : "";
          return `
            <section class="highlight-cinematic ${themeClass}${posClass}" id="destaque-${escapeHtml(block.id)}">
              <div class="cinematic-media">
                <img src="${escapeHtml(block.image)}" alt="${escapeHtml(block.alt)}" loading="lazy" decoding="async"${imgStyle} />
                <div class="cinematic-scrim" aria-hidden="true"></div>
              </div>
              <div class="container cinematic-caption-wrap">
                <div class="cinematic-caption">
                  <p class="highlight-phrase">${escapeHtml(block.phrase)}</p>
                  <span class="highlight-signature">${escapeHtml(block.signature)}</span>
                </div>
              </div>
            </section>`;
        }

        const alignClass = block.align === "photo-right" ? "is-reversed" : "";
        return `
          <section class="highlight-editorial ${themeClass} ${alignClass}" id="destaque-${escapeHtml(block.id)}">
            <div class="container highlight-grid">
              <div class="highlight-photo">
                <img src="${escapeHtml(block.image)}" alt="${escapeHtml(block.alt)}" loading="lazy" decoding="async" />
              </div>
              <div class="highlight-copy">
                <span class="hairline-accent" aria-hidden="true"></span>
                <p class="highlight-phrase">${escapeHtml(block.phrase)}</p>
                <span class="highlight-signature">${escapeHtml(block.signature)}</span>
              </div>
            </div>
          </section>`;
      })
      .join("");
  }

  function renderRecognition() {
    const rec = window.I18N_DATA[state.lang].recognition;
    $("#recognition-root").innerHTML = `
      <span class="section-index" id="recognition-label">${escapeHtml(rec.sectionLabel)}</span>
      <blockquote class="recognition-quote">
        <p>${escapeHtml(rec.quote)}</p>
        <footer>
          <cite>${escapeHtml(rec.quoteSource)}</cite>
          <span class="recognition-context">(${escapeHtml(rec.quoteContext)})</span>
        </footer>
      </blockquote>
      <div class="recognition-facts">
        ${rec.facts
          .map(
            (fact) => `
          <div class="recognition-fact">
            <strong class="fact-title">${escapeHtml(fact.title)}</strong>
            <span class="fact-detail">${escapeHtml(fact.detail)}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderBio() {
    const bio = window.I18N_DATA[state.lang].bio;
    $("#bio-panel").innerHTML = bio.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  function renderSeasons() {
    const seasons = window.I18N_DATA[state.lang].seasons;
    $("#season-ledger").innerHTML = seasons.items
      .map(
        (item) => `
        <article class="ledger-row">
          <span class="ledger-date">${escapeHtml(item.category)}</span>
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
    const cols = rep.columns;
    $("#repertoire-list").innerHTML = rows
      .map(
        (row) => `
        <div class="repertoire-row">
          <span class="rep-composer" data-label="${escapeHtml(cols.composer)}">${escapeHtml(row.composer)}</span>
          <span class="rep-work" data-label="${escapeHtml(cols.work)}">${escapeHtml(row.work)}</span>
          <span class="rep-context" data-label="${escapeHtml(cols.context)}">${escapeHtml(row.context)}</span>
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
              <img src="${escapeHtml(v.posterImage)}" alt="${escapeHtml(v.work)} — ${escapeHtml(v.composer)}" loading="lazy" decoding="async" />
              <div class="video-thumb-scrim">
                <span class="play-circle" aria-hidden="true"><span class="play-triangle"></span></span>
              </div>
              <span class="video-badge ${hasVideo ? "ready" : ""}">${escapeHtml(badgeLabel)}</span>
            </div>
            <div class="video-meta">
              <span class="video-composer">${escapeHtml(v.composer)}</span>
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

  function renderGalleryAndPress() {
    const gallery = window.I18N_DATA[state.lang].gallery;
    const featured = gallery.featuredPhoto;
    const pressPhoto = gallery.pressPhoto;

    $("#gallery-showcase").innerHTML = `
      <div class="showcase-split">
        <div class="showcase-copy">
          <h3 class="subsection-title subsection-title-light">${escapeHtml(gallery.gallerySubheading)}</h3>
          <p class="showcase-title">${escapeHtml(featured.title)}</p>
          <div class="showcase-actions">
            <button type="button" class="btn btn-dark-outline" data-lightbox-target="gallery">${escapeHtml(featured.zoomHint)}</button>
            <button type="button" class="btn btn-crimson" id="gallery-presskit-btn">${escapeHtml(gallery.pressKitBtn)}</button>
          </div>
        </div>
        <button type="button" class="showcase-photo-btn" data-lightbox-target="gallery" aria-label="${escapeHtml(featured.title)} — ${escapeHtml(featured.zoomHint)}">
          <img src="${escapeHtml(featured.src)}" alt="${escapeHtml(featured.alt)}" loading="lazy" decoding="async" />
        </button>
      </div>`;

    $("#press-featured").innerHTML = `
      <button type="button" class="press-cover-btn" data-lightbox-target="press" aria-label="${escapeHtml(pressPhoto.title)} — ${escapeHtml(pressPhoto.zoomHint)}">
        <div class="press-cover-frame">
          <img src="${escapeHtml(pressPhoto.src)}" alt="${escapeHtml(pressPhoto.alt)}" loading="lazy" decoding="async" />
        </div>
        <span class="press-cover-caption">${escapeHtml(pressPhoto.title)}</span>
      </button>`;

    $("#press-grid").innerHTML = gallery.pressItems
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
          <img src="${escapeHtml(photo.file)}" alt="${escapeHtml(photo.label[state.lang])}" loading="lazy" decoding="async" />
          <div class="presskit-item-body">
            <strong>${escapeHtml(photo.label[state.lang])}</strong>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(photo.file)}" download>${escapeHtml(pressText.download)}</a>
          </div>
        </div>`
      )
      .join("");
  }

  function renderAll() {
    applyStaticTranslations();
    renderHighlights();
    renderRecognition();
    renderBio();
    renderSeasons();
    renderRepertoire();
    renderMedia();
    renderGalleryAndPress();
    renderPressKitModal();
  }

  function openLightbox(target) {
    const gallery = window.I18N_DATA[state.lang].gallery;
    const item = target === "press" ? gallery.pressPhoto : gallery.featuredPhoto;
    $("#lightbox-img").src = item.src;
    $("#lightbox-img").alt = item.alt;
    $("#lightbox-title").textContent = item.title;
    $("#lightbox-modal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightbox-close").focus();
  }

  function openVideoModal(videoId) {
    const video = window.SITE_CONFIG.videos.find((v) => v.id === videoId);
    if (!video) return;
    const mediaText = window.I18N_DATA[state.lang].media;

    $("#media-modal-composer").textContent = video.composer;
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
    $("#media-modal-close").focus();
  }

  function openPressKit() {
    $("#presskit-modal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#presskit-close").focus();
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
    const navText = window.I18N_DATA[state.lang].nav;
    const isOpen = forceState !== undefined ? forceState : drawer.hidden;
    drawer.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? navText.menuClose : navText.menuOpen);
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

      const repBtn = e.target.closest("[data-rep-tab]");
      if (repBtn) {
        state.repTab = repBtn.getAttribute("data-rep-tab");
        renderRepertoire();
        return;
      }

      const videoCard = e.target.closest("[data-video-id]");
      if (videoCard) {
        openVideoModal(videoCard.getAttribute("data-video-id"));
        return;
      }

      const lightboxBtn = e.target.closest("[data-lightbox-target]");
      if (lightboxBtn) {
        openLightbox(lightboxBtn.getAttribute("data-lightbox-target"));
        return;
      }

      if (e.target.closest("#open-presskit-btn, #contact-presskit-btn, #gallery-presskit-btn")) {
        openPressKit();
      }
    });

    $("#copy-bio-btn").addEventListener("click", () => {
      const bio = window.I18N_DATA[state.lang].bio;
      const text = bio.paragraphs.join("\n\n");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(bio.copiedToast));
      }
    });

    $("#copy-email-btn").addEventListener("click", () => {
      const email = window.SITE_CONFIG.contact.email;
      const msg = window.I18N_DATA[state.lang].contact.emailCopied;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => showToast(msg));
      }
    });

    $("#lightbox-close").addEventListener("click", closeAllModals);
    $("#media-modal-close").addEventListener("click", closeAllModals);
    $("#presskit-close").addEventListener("click", closeAllModals);
    ["#lightbox-modal", "#media-modal", "#presskit-modal"].forEach((id) => {
      $(id).addEventListener("click", (e) => {
        if (e.target === $(id)) closeAllModals();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        if (!$("#mobile-drawer").hidden) toggleMobileDrawer(false);
      }
    });

    $("#menu-toggle").addEventListener("click", () => toggleMobileDrawer());
    $$(".mobile-nav a").forEach((link) => {
      link.addEventListener("click", () => toggleMobileDrawer(false));
    });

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
