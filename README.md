# Via Bravo

Run the tower at San Francisco, Portland or Tokyo Haneda. Guide planes from gate to runway and decide who lands next.

[Download for Mac](https://github.com/TianyiMu/via-bravo/releases/latest/download/Via-Bravo-macOS-arm64.zip) · [Website](https://viabravo.mtianyi.com/) · [Release notes](https://github.com/TianyiMu/via-bravo/releases)

## Play on an Apple silicon Mac

Download `Via-Bravo-macOS-arm64.zip`, unzip it and open **Via Bravo**. The game runs offline. Start with **Portland → Training → Clear** and use the in-game guide.

This build has no Apple Developer ID signature or notarization. macOS may block it from opening.

## Verify the download

The [latest release](https://github.com/TianyiMu/via-bravo/releases/latest) includes a SHA-256 checksum. Save both files in the same folder and run this command there.

```sh
shasum -a 256 -c Via-Bravo-macOS-arm64.zip.sha256
```

This repository hosts game downloads and release notes. The playable app is in the macOS ZIP. GitHub’s automatic source archives contain the files in this repository.

Airport map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The app includes map data, credits and license notices.

## Update the website

The site lives in [website/](website/). Open [index.html](website/index.html) in a browser to preview it. HTML, CSS, JavaScript, images and fonts are served directly, with no build step.

Push website changes to `main` to deploy them to [viabravo.mtianyi.com](https://viabravo.mtianyi.com/). Cloudflare Workers serves only `website/` as configured in [wrangler.jsonc](wrangler.jsonc). Keep private files out of this public repository.

Game releases are independent. Keep the filename `Via-Bravo-macOS-arm64.zip` on every latest GitHub release so the download links keep working.
