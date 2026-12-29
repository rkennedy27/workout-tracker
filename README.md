# Workout tracker

A push, pull, legs and upper workout log that installs on a phone's home screen and opens without a signal.

- **Your log stays on your device.** Sets, weights and reps are kept in the browser's storage and never sent anywhere. Use **Back up or move your log** to copy them.
- **The exercise list** is read from a Google Sheet that is viewable by link. The app keeps a copy on the device for when it's offline. To use another sheet, change its id in `index.html`.

There is no build step: it's plain HTML, a manifest and a service worker, served by GitHub Pages from the root of `main`.

The font is [Archivo](https://github.com/Omnibus-Type/Archivo), under the SIL Open Font License 1.1.
