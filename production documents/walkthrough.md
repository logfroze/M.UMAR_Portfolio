# Implementation Walkthrough: Offline PWA Capabilities

The setup for making the portfolio fully offline capable using Vite is now complete. The changes allow the service worker to automatically precache dynamically hashed asset files like JS, CSS, and optimized images, ensuring zero downtime for your users when internet connectivity drops.

## Changes Made

1.  **Plugin Installation**: 
    -   Installed the industry-standard `vite-plugin-pwa` and `workbox-window`.

2.  **Configuration (vite.config.js)**:
    -   Migrated `manifest.json` completely into the Vite build configuration.
    -   Configured Workbox inside `vite.config.js` to automatically target `**/*.{js,css,html,ico,png,svg,pdf}` ensuring the fonts, images, and CVs are all stored offline.
    -   Increased `maximumFileSizeToCacheInBytes` to 5MB, which correctly caches the `pwa-logo-square.png` alongside smaller PDFs.

3.  **Application Entry (main.jsx)**:
    -   Removed the custom manual `serviceWorker` script which was only precaching root pages.
    -   The application now uses Vite PWA's auto-registration setup via virtual scripts, injected into the document at build time.

4.  **Cleanup**:
    -   Safely removed `/public/sw.js` and `/public/manifest.json` as their roles have been fully superseded by the dynamic vite plugin pipeline.

## Verification Performed

-   ✅ Run `npm run build`: The terminal output successfully reports `PWA v1.3.0` generated the `dist/sw.js` and `dist/workbox-[hash].js` entries alongside `dist/manifest.webmanifest`. The 40 precached items encompass everything required to run the SPA completely detached from the web.

## Testing Offline Mode (Next Steps for You)

1.  Run `npm run preview`.
2.  Open the local server URL in your browser.
3.  Open the browser **Developer Tools (F12)** -> **Application Tab** -> **Service Workers**. You should see it activated and running.
4.  Navigate to the **Network Tab**, check the **Offline** checkbox (or change throttling to Offline).
5.  Refresh the page—your portfolio should load instantly!
