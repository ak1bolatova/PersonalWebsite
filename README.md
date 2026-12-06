# KBTU Personal Portfolio

A static, multilingual personal portfolio in Kazakh, Russian, and English. It uses only HTML, CSS, and vanilla JavaScript.

## Structure

- `index.html`: detects a saved/browser language and redirects.
- `404.html`, `.htaccess`: multilingual not-found page and HTTPS redirect.
- `kk/`, `ru/`, `en/`: seven matching pages per language.
- `assets/css/styles.css`, `assets/js/main.js`: shared styles and behavior.
- `assets/img/campus.webp`: user-provided optional home hero photo.
- `assets/fonts/InterVariable.woff2`: optional self-hosted Inter variable font.
- `docs/font-test.html`: noindex Kazakh glyph specimen.

## Run locally

Open `index.html` in a browser. For direct language access, open `kk/index.html`, `ru/index.html`, or `en/index.html`.

## Deploy to InfinityFree

Upload the complete project contents, including hidden `.htaccess`, into `htdocs`. Enable HTTPS for the hosting domain.

## Add a language

Copy one language directory, translate every page and metadata, update its `lang` attribute and alternate links, add the language to the header and footer selectors and to the root redirect allowlist, and translate the 404 message. Preserve the same page order and placeholder tokens.

Replace every `[[...]]` token with approved personal content before publishing.

For one-place editing, open `assets/js/main.js` and fill the `portfolioData` object near the top.
Leave a value as an empty string to keep its placeholder visible. Localized values use `kk`, `ru`, and `en`.
Set `STUDY_YEAR` to a number; it is displayed with the course/year wording localized automatically.

## Credits and local assets

The design uses Inter by Rasmus Andersson, licensed under the SIL Open Font License 1.1. Download the official variable WOFF2 font as `InterVariable.woff2` and place it in `assets/fonts/InterVariable.woff2`; no remote font request is used. Provide `assets/img/campus.webp` as an original or approved university-building photo, at most 1600 pixels wide and 200 KB, with no identifiable people. The line icons are original inline SVGs created for this site.
