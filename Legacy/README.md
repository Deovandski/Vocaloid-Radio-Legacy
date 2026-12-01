# Legacy: the Vocaloid Radio app source code

This folder is the original source code of the Vocaloid Radio apps, written by Deovandski Skibinski Junior in 2013 and 2014. It is kept as it was. Nothing here is built by the website.

## What is here

| Folder | What it is |
|---|---|
| [Android/](Android) | Android app, version 1.0 (Xamarin, C#). Play and Stop, a background audio service, song info and recent tracks pages. |
| [Windows Gadget/](Windows%20Gadget) | Windows 7 desktop gadgets (HTML, CSS, JavaScript): the Full gadget 2.2, and the Player and Info gadgets 3.1. |
| [Windows Phone/](Windows%20Phone) | Windows Phone 8.0 apps (versions 2.5.1, 3 and 3.1) and the Windows 8.1 universal app for phone and PC (version 4.2), in C# and XAML. Also the notes kept with them. |
| [Docs/](Docs) | Design notes: the app design rules, the page flowchart, the text resource sheets for translators. |

## What was left out, and why

- **Keys and certificates.** The Android keystore and its password notes, the Windows Store signing keys (`.pfx`) and certificates (`.cer`).
- **Store identities.** `Package.appxmanifest` and `Package.StoreAssociation.xml`. In the files that stayed, the store product and publisher IDs, the ad unit IDs and the certificate thumbprint now read `REDACTED`. These are the only edits to the originals.
- **Pictures.** The apps used fan art, station banners and store badges that belong to other people, so no pictures are here except the author's own flowchart. A project that builds from this code needs its own images.
- **Built files.** `bin/`, `obj/`, NuGet packages, app packages (`.apk`, `.xap`, `.appx`, `.gadget`), `.dll` files, and Visual Studio's own files (`.suo`, `.user`, `UpgradeLog.htm`).
- **Other people's code that is easy to get.** jQuery 1.11.1 (the gadgets load it from `js/jquery-1.11.1.js`) and Microsoft's sample projects.
- **Older versions kept only as zip files** (Windows Phone 1.0.1 to 2.5 and 4 to 4.1, gadgets 1.0 to 3). They have not been checked for keys yet.
- **Private notes and letters.**

## Parts that came from elsewhere

The code says so itself:

- The gadgets were based on David Gevaerts' radio gadget (see `settings.htm` and the `Gevaerts.Gadgets` namespace).
- The Windows Phone 8.0 apps started from Windows Phone App Studio (the `WPAppStudio` namespaces and `readme.txt`).
- The Android audio service follows Xamarin's background streaming audio sample (the `com.xamarin.action.*` names).
- The song, listener and recent track widgets were Centova Cast scripts served by the radio's host (`streaminfo.js`, `recenttracks.js`).

## Will it still run?

Probably not as it is. Windows Phone, Windows 7 gadgets and this version of Xamarin are all retired, and the code points at the radio host's 2014 addresses (`http://curiosity.shoutca.st:8019/…`) and widget scripts. The [website](https://deovandski.github.io/Vocaloid-Radio-Legacy/) recreates the apps so you can still listen.
