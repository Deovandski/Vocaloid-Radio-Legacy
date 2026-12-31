# AI Disclosure

This repository was built with an AI assistant, **Claude** (by Anthropic), working from Deovandski's originals and direction. This page says plainly which parts are human work, which parts the AI wrote, and how the two fit together. Keep it up to date as the project grows.

## The short version
- **The apps are human-made.** Everything in `Legacy/` is Deovandski Skibinski Junior's work from 2013 and 2014: the Windows Phone and Windows 8.1 apps, the Android app, the Windows 7 gadgets and the design notes. Parts that started from other people's code are named in [Legacy/README.md](Legacy/README.md).
- **No AI-generated images.** The recreated apps on the website are drawn with HTML and CSS; the pictures on it are the author's own flowchart and his own background picture for the Windows Phone menu. The logo in the README heading and the site's icon are the station's logo and the app's icon, copied from the author's app repositories.
- **Some things are AI-written, and they're labeled.** The website's code and its own text, the recreated players, the build and translation tools, and the docs. The text inside the recreated apps is the apps' own; the design rules are quoted from the author's notes.
- **The AI chose what to publish, by the author's rules.** It read the original folder, left out keys, certificates, store identities, pictures and built files, and replaced store and ad IDs with `REDACTED`. The list is in [Legacy/README.md](Legacy/README.md).
- **The translations are AI-written, and every translated page says so.** The website is offered in Chinese, Japanese, Portuguese, Spanish, Arabic, Korean, Malay, Thai, German, Vietnamese, Italian, French, Hindi and Indonesian. Claude translates the English ahead of time (not machine translation on the fly). Each translated page carries a banner saying it was AI-translated from the original, with a link to the English. English is the source; if a translation and the English disagree, the English wins.
- **A human decides.** Deovandski directs the work, sets the rules and chooses what gets merged.

## Attribution statement
Modeled on the questions in IBM's [AI Attribution Toolkit](https://www.research.ibm.com/blog/AI-attribution-toolkit) (what AI was used, what it contributed, how much humans shaped it, and who is accountable):

> **AI system:** Claude, a large language model by Anthropic, used as an assistant with access to the repository files and the author's original folder (November 2026).
> **Human contribution:** the apps and their source code, the design notes, the idea of a memorial site where the radio still plays, the rules, review and approval.
> **AI contribution:** reading the original code; choosing and scrubbing the files to publish; designing and coding the website and the recreated players; writing the docs.
> **Human modification:** Deovandski reviews and requests changes.
> **Accountability:** Deovandski Skibinski Junior.

## File by file

| Path | Where it comes from | What the AI did |
|---|---|---|
| [Legacy/](Legacy) | The author's original folder, written in 2013 and 2014. | Copied the source files; left out keys, store identities, pictures and built files; replaced store and ad IDs with `REDACTED`. Wrote `Legacy/README.md`. Nothing else was changed. |
| [src/components/reusable/RetroRadio.astro](src/components/reusable/RetroRadio.astro) | The layouts, colours and words of the original apps (`Legacy/`). | Rebuilt the three apps in HTML and CSS and wrote the player script. |
| [src/](src) | Facts from the original code and notes; the layout from Deovandski-repo-template. | Designed and coded the pages and styles. The site's own text is AI-written; the design rules are quoted. |
| [tools/](tools) | `i18n.ts` is a TypeScript port of [HusbandOutWorld's](https://github.com/Deovandski/HusbandOutWorld) `tools/i18n.py`. | Written by the AI. |
| [public/icons/](public/icons), `public/icon.png` | The Vocaloid Radio app's own icon, from [vocaloid-radio-android](https://github.com/Deovandski/vocaloid-radio-android) (`ic_launcher-web.png`). | Resized it to the sizes a website needs. Nothing was redrawn. |
| [public/link-preview.jpg](public/link-preview.jpg) | Words from the home page, in `tools/link-preview.html`. | Laid out by the AI in HTML and CSS. No picture is used. |
| [content/i18n](content/i18n) | The website's English. | **Translated by the AI**, segment by segment. |
| [.github/](.github) | The workflows of Deovandski's other repositories. | Written by the AI. |
| [README.md](README.md), [CLAUDE.md](CLAUDE.md), [docs/](docs), [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md), this page | Patterns from Deovandski's other repositories. | Written by the AI, from [Deovandski-repo-template](https://github.com/Deovandski/Deovandski-repo-template). |

## Contributing
PRs are welcome, with or without AI help. If you used AI for a contribution, say so in the PR description and add a line to the table above.

Every issue, pull request or suggested code from anyone other than Deovandski is flagged (the `needs-deo-interview` label) for him to talk with you first. Nobody, human or agent, runs its code until he has reviewed and approved it.

© Deovandski Skibinski Junior.
