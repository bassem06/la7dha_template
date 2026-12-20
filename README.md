# La7dha Memory Page

A responsive React + Vite template for a private La7dha QR-code memory page.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build for hosting
Run `npm run build`. Upload the contents of `dist/` to any static hosting provider.

## Personalize this template
- Replace the six gallery placeholders in `src/main.jsx` with `<img>` elements pointing to your customer's photos.
- Update the `memories` array to change timeline dates, titles and descriptions.
- Replace the video placeholder with a video player or hosted video embed.
- Change the message in the `message-section`.
- The La7dha Arabic wordmark is currently text-based. Replace it with your official logo asset when available.

## QR-code workflow
Each physical product should have its own unique URL, for example:
`https://memories.la7dha.tn/dorra-a8f3`

Generate a real QR code that points to that URL. This demo is a front-end template only; it does not include customer accounts, photo uploads, database storage, or password protection. Add a backend and access controls before storing real private customer memories.
