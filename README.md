# Portfólio Oficial — Cecília Massa (Mezzo-Soprano)

Site estático editorial bilíngue (Português / Inglês), construído em HTML, CSS e JavaScript puros, sem etapa de build.

## Como visualizar localmente

No terminal, dentro da pasta `000_CECILIA`:

```bash
python3 -m http.server 8765 --directory site
```

Depois acesse `http://localhost:8765` no navegador.

---

## Como atualizar contatos, vídeos do YouTube e faixas de áudio

Tudo fica centralizado em `site/js/media-config.js`:

1. **E-mail e redes sociais (`contact`)**:
   - Altere `email` (ex.: `"contato@ceciliamassa.com"`), `instagram`, `youtube` e `spotify`.
2. **Vídeos (`videos`)**:
   - Em cada item da lista, preencha `youtubeId` com o código final do link do YouTube (por exemplo, para `https://www.youtube.com/watch?v=ABC123xyz`, use `"ABC123xyz"`).
   - O cartão passa automaticamente a exibir o botão **Assistir** e abre o vídeo incorporado no modal.
3. **Áudios (`audios`)**:
   - Coloque arquivos `.mp3` leves em `site/assets/audio/` e preencha `audioSrc` (ex.: `"assets/audio/aria-bach.mp3"`).
   - Um player nativo aparece automaticamente na linha correspondente.

---

## Como editar textos, biografia, agenda e repertório

Todos os textos em Português (`pt`) e Inglês (`en`) ficam em `site/js/i18n.js`, organizados por seção (`bio`, `season`, `repertoire`, `gallery`, `contact`).
