# Privacy

## The website

The website at https://deovandski.github.io/Vocaloid-Radio-Legacy/ has no cookies, no analytics and no ads. Everything on it runs in your browser; nothing you type is sent anywhere. The site is hosted on GitHub Pages, so [GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) sees your IP address when it sends you the page.

The Settings menu (the gear, top right) saves your Language and Text size choices in your browser's local storage, under the key `Vocaloid-Radio-Legacy-site`, so they are remembered next time. They never leave your device; clearing the site's data removes them.

**Offline copies.** So the site (and the app, if you install it) opens without a connection, a service worker saves copies of the home page and of every page you open, with their styles, scripts and fonts, in your browser's Cache Storage. Images and anything from other websites are never saved. The copies stay on your device and are never sent anywhere; clearing the site's data removes them.

**Master reset.** Settings › **Master reset** removes everything above from the browser at once: your settings and the offline copies. It asks first. It touches nothing that Deovandski's other websites saved, and nothing is sent anywhere.

**Stats for nerds.** The debug page (Settings › DEBUG, `/debug/`) shows what your browser tells the page about itself: browser and device, screen, storage use, connection, page timings. It reads this only to show it to you on that page. Nothing is saved and nothing is sent anywhere; the page only asks this website for its build file (`stats.json`) and times three small requests to it.

The website is also offered in other languages. Those versions were translated ahead of time by AI (Claude) from the English original and say so in a banner at the top.

**The radio players.** The home page and the Radio page (where the installed app opens) have players that play Vocaloid Radio's public stream. Nothing is asked of the radio until you press Play. After that, your browser connects to the radio's host (`vocaloid.radioca.st`) for the sound, and asks it for the current song title and listener count every 20 seconds while a player is on screen, and once a minute while the page is in the background (so your lock screen can show the song). That host is not part of this website; it sees your IP address, like any website you visit. Pressing Stop ends both. The list of recent songs is kept in the page's memory only and is gone when you leave. The players save nothing.

**The old apps.** The apps in `Legacy/` are no longer published anywhere. Their code is kept for reading; this website does not run it.

Questions: open an [issue](https://github.com/Deovandski/Vocaloid-Radio-Legacy/issues).

Copyright (c) 2026, Deovandski Skibinski Junior.
