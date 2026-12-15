# Dharti — Nepal land measurement

React + TypeScript + Vite, Leaflet/OpenStreetMap, Turf and browser Geolocation. GPS results are approximate, not legal surveys.

## Run

```sh
npm install
npm run dev
npm run build
```

GPS requires HTTPS or localhost; a phone cannot use a computer's localhost. Map tiles require internet access.

## Test on Android

1. Open the HTTPS deployment in Chrome, enable Android Location and permit precise location for the browser and website.
2. Outdoors, tap Start Measurement, wait for a GPS fix and walk the entire perimeter. Keep the screen on; browsers may suspend background GPS. Pause/resume if needed.
3. Tap Finish after at least three distinct fixes. Drag points to correct the boundary, enter a name and save. Crossed or zero-area polygons must be corrected. Open History to review or delete. Refresh to verify persistence.
4. Test permission denial in browser site settings and signal loss indoors. Chrome DevTools Sensors can simulate GPS locations for desktop tests.

Completed records live only on this device in localStorage for two hours after saving. Expiration is cleaned on launch, history access and periodically while open. Clearing browser data removes them. Only invalid coordinates and consecutive exact duplicates are filtered. Duration includes pauses. Turf calculates polygon area, not walking distance. Conversion uses the exact square foot definition (1 ft² = 0.09290304 m²) and 72,900 ft² per Bigha; 6,772.63 m² is rounded. Dates use Asia/Kathmandu.
