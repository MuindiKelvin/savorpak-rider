# SavorPak Rider App

A responsive React web app that recreates the SavorPak Rider mobile app flow:
login, home dashboard, load board, load details, accept/decline, pickup
navigation, PIN/QR pickup verification, delivery navigation, customer
arrival, bottle exchange, and delivery completion — plus Active Loads,
Earnings, and Profile tabs.

## Running locally

```bash
npm install
npm run dev
```

Open the printed local URL in a browser. The app fills the screen on phones
and tablets, and renders inside a centered phone-shaped frame on desktop
browsers so the experience reads correctly everywhere.

## Building for production

```bash
npm run build
```

Outputs static files to `dist/`. These files can be hosted anywhere
(Netlify, Vercel, S3, GitHub Pages, etc.) since the app uses hash-based
routing (`#/home`, `#/load-board`, ...) and needs no special server
configuration.

## Converting to Android / iOS

This app is a great starting point for native conversion because it has
no browser-only dependencies (no `localStorage`/`sessionStorage`, no
desktop-only APIs). The recommended path is
[Capacitor](https://capacitorjs.com/), which wraps the existing build in a
native shell with access to native APIs (camera, GPS, push notifications)
when you need them later.

1. `npm install @capacitor/core @capacitor/cli`
2. `npx cap init "SavorPak Rider" "com.savorpak.rider"`
3. `npm run build`
4. `npx cap add android` and/or `npx cap add ios`
5. `npx cap copy`
6. Open the generated `android/` project in Android Studio, or `ios/` in
   Xcode, and run on a device or simulator.

Because routing uses `HashRouter`, the app works correctly when loaded from
a local file inside the native shell (no server required).

## Project structure

```
src/
  components/   Shared UI: status bar, screen header, stepper, map, nav
  context/      AppDataContext — rider, loads, and delivery state
  screens/      One file per screen, matching the original app flow
  App.jsx       Route definitions
  index.css     Design tokens (colors, spacing, radii) and resets
```

## Design notes

Colors, spacing, and component states were matched directly from the
original app screen recordings. Design tokens live in `src/index.css` as
CSS variables (`--sp-*`) so the palette can be adjusted from one place.

The in-app status bar (`src/components/StatusBar.jsx`) shows the device's
real clock, live, rather than a fixed mockup time. Battery level reflects
the real device charge where the browser exposes it (most Android
browsers); browsers that don't expose battery data (notably iOS Safari,
which removed the Battery Status API) fall back to a neutral icon rather
than showing a fake percentage. Signal/Wi-Fi icons reflect real online vs.
offline status — browsers don't expose actual cell signal strength to
web pages, so that detail can't be shown precisely on any web app.

Once wrapped as a native app via Capacitor, you may prefer to hide this
in-app status bar entirely and let the OS's own status bar show through
instead, since a native shell already renders one above your app's
content.
