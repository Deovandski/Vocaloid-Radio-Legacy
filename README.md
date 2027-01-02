## Vocaloid Radio Legacy
![Vocaloid Radio logo](/Documents/VocaloidRadioLogo.jpg)

[![Group](https://raw.githubusercontent.com/Deovandski/Vocaloid-Radio-Legacy/badges/group.svg)](https://github.com/Deovandski/Repo-Badges#who-uses-it) [![Tests](https://raw.githubusercontent.com/Deovandski/Vocaloid-Radio-Legacy/badges/tests.svg)](https://github.com/Deovandski/Vocaloid-Radio-Legacy/actions/workflows/ci.yml) [![Coverage](https://raw.githubusercontent.com/Deovandski/Vocaloid-Radio-Legacy/badges/coverage.svg)](https://github.com/Deovandski/Vocaloid-Radio-Legacy/actions/workflows/ci.yml)

The source code of the Vocaloid Radio apps, made open, and a website that remembers them.

In 2013 and 2014, [Deovandski](https://github.com/Deovandski) built the apps for Vocaloid Radio, a fan-run internet radio: for Windows Phone, Windows 8.1, Android and the Windows 7 desktop. The stores and the phones are gone. This repository keeps the code, and its website rebuilds the apps in the browser so the radio still plays.

**Website:** https://deovandski.github.io/Vocaloid-Radio-Legacy/ · **Listen:** https://deovandski.github.io/Vocaloid-Radio-Legacy/radio/

The later versions of the apps, with their full history, are in [vocaloid-radio-windows](https://github.com/Deovandski/vocaloid-radio-windows) and [vocaloid-radio-android](https://github.com/Deovandski/vocaloid-radio-android).

## What is here

| Path | What it is |
|---|---|
| [Documents/](Documents) | The Vocaloid Radio logo at the top of this page, the same file as in the two app repositories. It is the station's and not part of the MIT license. The site's icon (`public/icons/`) is the app's own icon, on the same terms. |
| [Legacy/](Legacy) | The original source code, kept as it was: the Windows Phone and Windows 8.1 apps (C#, XAML), the Android app (Xamarin, C#), the Windows 7 gadgets (HTML, JavaScript) and the design notes. Its [read-me](Legacy/README.md) lists what was left out and why. |
| [src/](src) | The website (Astro + TypeScript). The home page has the three recreated apps (`src/components/reusable/RetroRadio.astro`), the story of each app and the design rules. `/radio/` is a plain player; the installed app opens there and keeps playing in the background. |
| [content/i18n/](content/i18n) | The website's translations (14 languages besides English). |
| [tools/](tools), [docs/](docs) | The build and translation tools, and why the site is built this way. |

## No keys, no store identities

Signing keys, certificates, the Android keystore and the store manifests were never added to this repository. Store and ad IDs inside the code read `REDACTED`. `.gitignore` blocks the file types and CI fails if one is committed. Pictures from the apps are left out as well, because most were fan art and banners that belong to other people. The exceptions are the station's logo in this read-me's heading and the app's icon, which is the site's icon.

## Listening

The players on the website play today's public stream of [Vocaloid Radio](https://vocaloidradio.com/). The station is run by its own team; this repository is not affiliated with it. The stream's address is in one place, `RADIO` in [src/lib/site.ts](src/lib/site.ts).

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install |
| `npm run dev` | Live English site while editing |
| `npm run check` | Type check: TypeScript, `.astro` files, content schemas |
| `npm test` | The tests: a new repo's first steps, the translations, the rules files |
| `npm run test:report` | The same tests, and how much of the code they run (`coverage.lcov`, `tests.xml`) |
| `npm run format` | Lays out every TypeScript file the same way (CI checks it) |
| `npm run build` | Astro builds `dist/`, then every language goes into `_site/` |
| `npm run preview` | Serves `_site/` at the base path, the way GitHub Pages does |
| `npm run i18n -- status` | How much of each language is translated |
| `npm run perf` | What each page costs a visitor, against `perf-budget.json` |
| `npm run photos:resize` | Shrinks photos over 2400 px (`-- --check` only looks) |
| `npm run photos:strip-gps` | Takes the location out of every picture; run it before committing a photo (`-- --check` only looks) |
| `npm run link-preview` | Makes the picture a shared link shows, from `tools/link-preview.html` |
| `npm run template:diff` | Which shared files are behind the template (`-- <file>` shows one, `-- --take <file>` takes it) |

The rules for working in this repository are in [CLAUDE.md](CLAUDE.md).

## Disclosure

The apps in `Legacy/` are human work from 2013 and 2014. The website, its recreated players and these docs were written with Claude (Anthropic) from that source code and Deovandski's direction; see [AI-DISCLOSURE.md](AI-DISCLOSURE.md).

## License

Code: [MIT](LICENSE) © Deovandski Skibinski Junior. The license lists what it does not cover. Made from [Deovandski-repo-template](https://github.com/Deovandski/Deovandski-repo-template).
