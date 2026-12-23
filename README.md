<div align="center">

<img src="public/logo-192.png" alt="TextSnapy logo" width="72" height="72">

# TextSnapy

**One word holds still. Everything else cuts.**

A free text match cut generator that runs entirely in your browser.<br>
Type a line, lock a word and export an HD video for Reels, Shorts or TikTok.

### [Open TextSnapy →](https://www.textsnapy.com)

[Templates](https://www.textsnapy.com/templates) · [Examples](https://www.textsnapy.com/examples) · [Guides](https://www.textsnapy.com/guides) · [FAQ](https://www.textsnapy.com/faq)

<img src="docs/demo.webp" alt="The word “still” stays in one place while the page, font and colours around it keep changing" width="420">

</div>

## What it does

A text match cut pins one word to the same spot on screen while the page around it changes several times a second. By hand, that means aligning dozens of text layers. TextSnapy does it in about thirty seconds.

1. **Write a line.** Your words fill the background of every cut.
2. **Lock a word.** It stays on the same spot in every frame.
3. **Pick a style.** Change the font, colours, pacing, motion and sound.
4. **Export.** The video is made on your own device.

![TextSnapy homepage](docs/screenshot.webp)

## Features

- **15 styles**, including newspaper, documentary, breaking news, cinematic, finance and gaming
- **Vertical, square and widescreen** (9:16, 1:1, 16:9) at 720p or 1080p, 30 or 60 fps
- **MP4 export**, with WebM and live recording as automatic fallbacks
- **Cut sounds made in the browser**, so there are no samples to license
- **Shareable links** that reopen a design, ready to remix
- **No account, no uploads and no forced watermark**

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/krishnashahane/Textsnapy.git
cd Textsnapy
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). No configuration is needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test` | Run the tests |
| `npm run check` | Type check, lint, test and build |

## How it works

```mermaid
flowchart LR
  A[Your text] --> B[Renderer<br>Canvas 2D]
  B --> C[Live preview]
  B --> D[Encoder<br>WebCodecs]
  S[Cut sounds<br>Web Audio] --> D
  D --> E[MP4 or WebM file]
```

The preview and the export share one renderer, so the file matches what you see. If a browser can't encode MP4, TextSnapy tries WebM, then records the canvas live.

Built with [Next.js](https://nextjs.org) 16, React 19, TypeScript and [Mediabunny](https://mediabunny.dev).

```
src/
├── app/          Pages, sitemap, robots and metadata
├── components/   Shared interface parts
├── content/      Guides, examples, tool pages and FAQ
├── editor/       The editor and export panel
├── engine/       Rendering, styles, sound, share links and export
└── lib/          Site settings, structured data, fonts, analytics and ads
```

## Configuration

Every setting is optional. Copy `.env.example` to `.env.local` to change one.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address used for canonical links, the sitemap and social cards |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address shown on the site |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | `umami` or `plausible`; leave empty for neither |
| `NEXT_PUBLIC_ANALYTICS_SRC`, `NEXT_PUBLIC_ANALYTICS_ID` | Script address and site ID for that provider |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Replaces the AdSense publisher ID in `src/lib/ads.ts` |
| `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE` | Turn on the in-article ad unit and set its slot ID |

If you host your own copy, replace the publisher ID in `src/lib/ads.ts` and `public/ads.txt` with yours.

## Privacy

Your text is drawn and encoded on your device. It is never uploaded to make a video. A shareable link does contain your text, so share it only with people you want to read it. The public site shows Google ads on its content pages; the [privacy policy](https://www.textsnapy.com/privacy) explains the cookies involved.

## Contributing

Found a bug or have an idea for a style? [Open an issue](https://github.com/krishnashahane/Textsnapy/issues). For code changes, run `npm run check` before opening a pull request.

## Creator

Made by **Krishna Shahane**: [Instagram](https://www.instagram.com/urstrulylkrishna/) · [X](https://x.com/krishnashahane_) · [GitHub](https://github.com/krishnashahane)

## License

[MIT](LICENSE)
