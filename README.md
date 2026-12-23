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

TextSnapy works without any setup. To change a setting, copy the example file and edit it:

```bash
cp .env.example .env.local
```

<details>
<summary><b>See all settings</b></summary>

<br>

Every name starts with `NEXT_PUBLIC_`, so `SITE_URL` below is `NEXT_PUBLIC_SITE_URL` in the file.

| Setting | What it does |
| :-- | :-- |
| **Site** | |
| `SITE_URL` | Your public address, used in search results, the sitemap and link previews |
| `CONTACT_EMAIL` | The email address shown on the site |
| **Analytics** | |
| `ANALYTICS_PROVIDER` | `umami` or `plausible`; leave empty to use neither |
| `ANALYTICS_SRC` | The provider's script address |
| `ANALYTICS_ID` | Your site ID with that provider |
| **Ads** | |
| `ADSENSE_CLIENT` | Your AdSense publisher ID |
| `ADS_ENABLED` | `true` shows the ad unit inside articles |
| `ADSENSE_SLOT_ARTICLE` | The slot ID for that ad unit |

</details>

> [!IMPORTANT]
> **Hosting your own copy?** Set your own `CONTACT_EMAIL`, and put your AdSense publisher ID in both `src/lib/ads.ts` and `public/ads.txt`. Otherwise your site will use this project's details.

## Privacy

- **Videos stay on your device.** Your text is drawn and encoded in your browser, never uploaded to make a video.
- **Share links contain your text.** Anyone with the link can read it.
- **Ads use cookies.** The public site shows Google ads on its content pages. The [privacy policy](https://www.textsnapy.com/privacy) has the details.

## Contributing

Bug reports and style ideas are welcome: [open an issue](https://github.com/krishnashahane/Textsnapy/issues).

To change the code:

1. Fork the repo and create a branch.
2. Make your change.
3. Run `npm run check`. It runs the type check, linter, tests and build.
4. Open a pull request that explains what changed and why.

## Creator

Made by **Krishna Shahane**: [Instagram](https://www.instagram.com/urstrulylkrishna/) · [X](https://x.com/krishnashahane_) · [GitHub](https://github.com/krishnashahane)

## License

[MIT](LICENSE)
