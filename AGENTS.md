# Repository Guidelines

## Project Structure

Edit French page fragments in `content/`. Navigation order, page titles, slugs and legacy WordPress IDs live in `content/pages.json`. Each slug needs a matching file such as `content/coach.html`. Keep existing IDs stable so bookmarked links continue to work.

`build.mjs` generates shared navigation and page markup. Put CSS and browser JavaScript in `public/`, and images, PDFs and MP4s in `public/assets/`. The build replaces `dist/` on every run. Keep generated files out of Git.

## Build and Preview

Use Node.js 24 or later. The build and tests require no package installation.

- `node build.mjs` regenerates the static site.
- `npx serve dist` starts a local HTTP preview. Rebuild after edits and refresh the browser.
- `node --check public/site.js` checks browser script syntax.
- `node --test` runs the built-in Node test runner against the latest build.

## Coding Style

Use two spaces, single quotes in JavaScript, and lowercase, hyphenated names for new pages and assets. Keep links relative so they work under the GitHub Pages project path. Preserve UTF-8 accents. Follow existing formatting manually. No formatter or linter is configured.

## Testing

Place tests in `tests/*.test.mjs`. Cover new route or embed behavior and keep local references valid. There is no percentage coverage target. Preview changed pages at phone and desktop widths. For video changes, check keyboard access, playback and fullscreen controls.

## Commits and Pull Requests

This repository has no established commit convention. Use short imperative subjects such as `Add coaching video`. Describe the change, link related issues when available, and include test results and screenshots for visible changes. Pull requests run checks. Successful builds on `main` deploy through GitHub Pages once enabled.
