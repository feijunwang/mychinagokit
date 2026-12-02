# ChinaGoKit

A static English toolkit for international visitors to China. It includes a visa and transit screener, Chinese cards with downloadable PNGs, a budget and wallet-fee calculator, and 56 passport guides. The tools run in the browser. The card generator keeps addresses and phone numbers on the device.

## Preview and verify

Open `index.html` directly to use the home tools. To preview all directory-style URLs, serve the repository root over HTTP. For example, run `python -m http.server 8080` and open `http://localhost:8080/`.

```sh
node build-seo-pages.js
node verify-site.js
```

The generator writes the 56 passport guides, the directory, the homepage’s generated guide and FAQ sections, `robots.txt` and `sitemap.xml`. Both scripts use Node’s standard library. The site needs no build step or package installation to deploy.

## Cloudflare Pages

Connect this repository in Cloudflare Pages. Use `main`, the repository root, no framework preset, and no build command. Set the output directory to `.`. In the Pages project’s **Custom domains**, add `mychinagokit.com`. The apex domain must be active as a Cloudflare zone under the same account, with the registrar pointing to its assigned Cloudflare nameservers.

See [Cloudflare static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) and [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Maintenance

- `data.js` contains dated policy lists and official sources, itinerary examples, budget assumptions, and card phrase presets. Update the homepage’s visible policy-review date when rechecking the lists, then regenerate and verify.
- `affiliates.js` contains four partner configurations with Chinese comments. Public partner links are provided until you replace them with your approved tracking URLs. Set `sponsored` on those links to enable their disclosure.
- The budget uses an editable planning rate of CNY 7.10 per USD. Final payment charges depend on the provider, payment method and card terms.
- The Great Wall image was generated with the built-in ImageGen tool. Prompt: Create one landscape 3:2 photorealistic editorial travel photograph for a premium China travel website. Great Wall of China at Jinshanling from a high nearby viewpoint, a recognizable weathered brick watchtower anchored at lower right of center, the winding wall leading diagonally from center foreground toward the distant hazy mountain ridges. Olive green hills, impalpable layers of peach and off-white morning haze, autumn ochre accents, restrained subtle analog grain, soft natural light. Art-directed for a warm ivory, vermilion, black-ink travel journal with soft but clear contrast. No people, no letters, no borders, no graphic overlays, no sun disc. Full bleed landscape composition with clear subject in right half.
- The local card font is a preset-character subset of [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) served by Google Fonts and distributed under the SIL Open Font License in `font-license.txt`. The browser’s system fonts provide additional glyphs for custom addresses.
