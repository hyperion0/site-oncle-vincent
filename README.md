# Vincent Bressac

Static reconstruction of [vincentbressac.com](https://vincentbressac.com/). The French text and media come from the original site. Confirm permission to publish them, including the contact details, before making the repository public.

## Preview

Use Node.js 24 or later.

```sh
node build.mjs
node --test
npx serve dist
```

Open the local address printed by the server. Rebuild after changing files. See [AGENTS.md](AGENTS.md) for the directory layout.

## Add a YouTube video

Paste this element into `content/videos.html` or another page fragment. Replace the 11-character ID after `v=` in a YouTube watch URL and provide a descriptive French title.

```html
<youtube-video video-id="YY-fv_ZelPE">Billet de François Morel</youtube-video>
```

Visitors click to load the privacy-enhanced player. The video owner must allow embedding. Use an HTTP preview or the published site for playback. See `content/liens.html` for examples with fallback links.

## GitHub Pages

Create an empty public GitHub repository and select **Settings → Pages → Build and deployment → GitHub Actions**. Push the local `main` branch to that repository. If Pages was enabled after the push, run **Actions → Check and publish → Run workflow** on `main`.

Pull requests build and test the site. A successful push to `main` publishes only `dist/` using GitHub's built-in token. The deployment summary links to the live site. The workflow leaves the original domain and DNS unchanged.
