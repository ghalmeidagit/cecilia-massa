/**
 * Configuração central de contatos, redes sociais e espaços preparados de mídia.
 * Para publicar vídeos reais do YouTube ou arquivos MP3 no futuro, basta preencher
 * `youtubeId` (ex.: "dQw4w9WgXcQ") ou `audioSrc` (ex.: "assets/audio/aria.mp3").
 */
window.SITE_CONFIG = {
  contact: {
    email: "contato@ceciliamassa.com",
    instagram: "https://instagram.com/ceciliamassamezzo",
    instagramHandle: "@ceciliamassamezzo",
    youtube: "",
    spotify: "",
    location: {
      pt: "São Paulo, Brasil",
      en: "São Paulo, Brazil"
    }
  },

  videos: [
    {
      id: "una-voce-poco-fa",
      composer: "Gioachino Rossini",
      work: "Una voce poco fa",
      operaOrContext: {
        pt: "Ópera Il Barbiere di Siviglia",
        en: "Opera Il Barbiere di Siviglia"
      },
      venueOrStudio: {
        pt: "Estúdio Arsis · Gravação de Portfólio",
        en: "Estúdio Arsis · Portfolio Recording"
      },
      year: "2020",
      posterImage: "assets/images/palco-adriana-leque.jpg",
      youtubeId: ""
    },
    {
      id: "parto-parto",
      composer: "Wolfgang Amadeus Mozart",
      work: "Parto, parto, ma tu ben mio",
      operaOrContext: {
        pt: "Ópera La Clemenza di Tito",
        en: "Opera La Clemenza di Tito"
      },
      venueOrStudio: {
        pt: "Estúdio Arsis · Voz & Piano",
        en: "Estúdio Arsis · Voice & Piano"
      },
      year: "2020",
      posterImage: "assets/images/palco-ufrj-canto.jpg",
      youtubeId: ""
    },
    {
      id: "werther-lettres",
      composer: "Jules Massenet",
      work: "Werther! Qui m'aurait dit la place",
      operaOrContext: {
        pt: "Ária de Charlotte · Ópera Werther",
        en: "Charlotte's Aria · Opera Werther"
      },
      venueOrStudio: {
        pt: "Estúdio Arsis · Concurso & Portfólio",
        en: "Estúdio Arsis · Competition & Portfolio"
      },
      year: "2021",
      posterImage: "assets/images/palco-adriana-cena.jpg",
      youtubeId: ""
    },
    {
      id: "magnificat-esurientes",
      composer: "Johann Sebastian Bach",
      work: "Esurientes implevit bonis (Magnificat, BWV 243)",
      operaOrContext: {
        pt: "Abertura da Temporada · O Sagrado e o Profano",
        en: "Season Opening · The Sacred and the Profane"
      },
      venueOrStudio: {
        pt: "Theatro Municipal de São Paulo · TV Cultura",
        en: "Theatro Municipal de São Paulo · TV Cultura"
      },
      year: "2019",
      posterImage: "assets/images/palco-barroco-cravo.jpg",
      youtubeId: ""
    },
    {
      id: "ah-chloris",
      composer: "Reynaldo Hahn",
      work: "À Chloris",
      operaOrContext: {
        pt: "Mélodie Francesa · Recital de Câmara",
        en: "French Mélodie · Chamber Recital"
      },
      venueOrStudio: {
        pt: "Série Canção Francesa · Voz & Piano",
        en: "French Song Series · Voice & Piano"
      },
      year: "2021",
      posterImage: "assets/images/palco-ufrj-maestro.jpg",
      youtubeId: ""
    },
    {
      id: "les-berceaux",
      composer: "Gabriel Fauré",
      work: "Les Berceaux, Op. 23 nº 1",
      operaOrContext: {
        pt: "Mélodie Francesa · Recital de Câmara",
        en: "French Mélodie · Chamber Recital"
      },
      venueOrStudio: {
        pt: "Série Canção Francesa · Voz & Piano",
        en: "French Song Series · Voice & Piano"
      },
      year: "2021",
      posterImage: "assets/images/retrato-pb-noite.jpg",
      youtubeId: ""
    }
  ],

  audios: [
    {
      id: "ich-habe-genug",
      index: "01",
      composer: "Johann Sebastian Bach",
      title: "Ich habe genug — Ária BWV 82",
      details: {
        pt: "Música Sacra · Cantata para Solista",
        en: "Sacred Music · Solo Cantata"
      },
      duration: "07:05",
      audioSrc: ""
    },
    {
      id: "va-laisse-couler",
      index: "02",
      composer: "Jules Massenet",
      title: "Va! Laisse couler mes larmes (Werther)",
      details: {
        pt: "Sessão Estúdio Cachuera · Voz & Piano",
        en: "Estúdio Cachuera Session · Voice & Piano"
      },
      duration: "03:18",
      audioSrc: ""
    },
    {
      id: "romance-debussy",
      index: "03",
      composer: "Claude Debussy",
      title: "Romance (L'âme évaporée et souffrante)",
      details: {
        pt: "Câmara · Com Lucas Nogara ao piano",
        en: "Chamber · With Lucas Nogara, piano"
      },
      duration: "02:35",
      audioSrc: ""
    },
    {
      id: "parto-arsis",
      index: "04",
      composer: "Wolfgang Amadeus Mozart",
      title: "Parto, parto, ma tu ben mio (La Clemenza di Tito)",
      details: {
        pt: "Estúdio Arsis · Gravação de Portfólio",
        en: "Estúdio Arsis · Portfolio Recording"
      },
      duration: "06:12",
      audioSrc: ""
    }
  ],

  pressKitPhotos: [
    {
      file: "assets/images/hero-perfil.jpg",
      label: { pt: "Retrato Editorial — Perfil em Chiaroscuro", en: "Editorial Portrait — Chiaroscuro Profile" },
      credit: "Sessão Editorial"
    },
    {
      file: "assets/images/hero-coruja-pb.jpg",
      label: { pt: "Retrato P&B — Série Pena de Coruja", en: "B&W Portrait — Owl Feather Series" },
      credit: "Acervo Oficial"
    },
    {
      file: "assets/images/editorial-maos-pb.jpg",
      label: { pt: "Retrato P&B — Mãos e Olhar", en: "B&W Portrait — Hands & Gaze" },
      credit: "Acervo Oficial"
    },
    {
      file: "assets/images/editorial-vestido-cinza.jpg",
      label: { pt: "Retrato Editorial — Vestido Cinza ao Anoitecer", en: "Editorial Portrait — Silver-Grey Gown at Twilight" },
      credit: "Acervo Oficial"
    },
    {
      file: "assets/images/palco-cenerentola-holofote.jpg",
      label: { pt: "Palco Operístico — Cena em Holofote", en: "Opera Stage — Spotlight Scene" },
      credit: "Acervo Oficial"
    },
    {
      file: "assets/images/palco-ufrj-orquestra.jpg",
      label: { pt: "Palco Sinfônico — Rapsódia para Contralto (UFRJ)", en: "Symphonic Stage — Alto Rhapsody (UFRJ)" },
      credit: "Foto: Vitor Jorge"
    }
  ]
};
