<!-- SPDX-License-Identifier: Apache-2.0 -->
# CYBER MAPS X

Independent, open geospatial platform. The repository is designed for a real-data-first 3D map and navigation system, with a browser/PWA frontend and separately deployable services for functions that cannot run securely or reliably on static GitHub Pages.

## Current implementation (0.1.0 foundation)

- MapLibre GL JS map using the OpenFreeMap Liberty vector style.
- 3D extruded building footprints/heights from the live vector source when those attributes exist. This is mapped OSM-derived geometry, not photorealistic building meshes; unmapped areas remain absent rather than being filled with invented objects.
- Browser GPS positioning with reported accuracy, address/coordinate search via Nominatim, and driving route calculation via OSRM public demo.
- Local solar altitude, sunset and lunar illumination calculation from map center and current device time.
- GeoJSON import/export and basic GPX waypoint/track-point import.
- Responsive dark control interface and a small same-origin service-worker shell cache.
- GitHub Actions build/deploy workflow for GitHub Pages.

## Run locally

Requires Node.js 22 and npm.

```sh
npm install
npm run dev
npm run build
npm test
```

For GitHub Pages, enable **Settings → Pages → Build and deployment → GitHub Actions**. The deployment URL becomes available only after the workflow succeeds.

## Data and realism policy

CYBER MAPS X must never fabricate roads, buildings, traffic lights, signs, trees, terrain, hazards or device states. Every displayed feature must carry provenance, timestamp/freshness where applicable, geometry/source metadata and a confidence/quality state. Missing source coverage must remain visibly missing. OSM completeness varies by region; OSM building footprints are not guaranteed to include heights or roof geometry.

The initial 3D view is vector-map 3D extrusion, not a global photogrammetry mesh. High-resolution terrain, photorealistic meshes, 3D Tiles, aerial imagery and offline regions require additional licensed datasets/providers and storage infrastructure. No terrain or photogrammetry data is fabricated in this release.

## Architecture roadmap (not yet implemented)

1. **Geodata core:** versioned source adapters, provenance model, validation pipeline, GeoJSON/GPX/GeoPackage/MBTiles/PMTiles/3D Tiles/GLB import, spatial indexing and signed update manifests.
2. **3D world:** DEM terrain, hillshade, building/bridge/tunnel models, vegetation and street furniture only from verified datasets; photogrammetry pipeline with camera calibration, GPS/IMU metadata, reconstruction jobs and review before publication.
3. **Navigation:** self-hostable routing graph, walking/cycling/driving profiles, elevation profiles, offline vector/raster packages, map matching and optional licensed live traffic feeds.
4. **Sky and environment:** solar/lunar ephemerides, twilight, stars/constellations/planets, weather and shadows with explicit source/time/accuracy metadata.
5. **Hazards and live updates:** moderated, source-backed roadworks/closures/obstacles with expiry, confidence and audit trail; no unverified automatic map edits.
6. **Devices:** authenticated CYBER_CAM/ESP32-S3 ingestion gateway, timestamped GPS/media, upload queue, health checks and explicit device pairing.
7. **Android companion:** permission-based phone integration, contacts/call actions and Bluetooth/audio routing through native Android APIs. A web page alone cannot answer phone calls or implement Bluetooth HFP.
8. **Communication/backend:** authenticated accounts, encrypted messaging/call signaling, synchronization and storage. These require a backend; GitHub Pages is static hosting and cannot run them.

## Deployment boundaries

GitHub Pages hosts the static frontend only. Routing/geocoding currently call public services directly and are subject to their terms and limits. Production operation needs self-hosted/contracted map and routing infrastructure, backend APIs, authentication, database/object storage, monitoring and backups. Never place private API keys in browser code or GitHub Pages artifacts.

## Licensing

Original project code is licensed under Apache-2.0; see `LICENSE`. External libraries and geospatial data remain under their own licenses. See `THIRD_PARTY_NOTICES.md`. OpenStreetMap data is ODbL, not Apache-2.0.
