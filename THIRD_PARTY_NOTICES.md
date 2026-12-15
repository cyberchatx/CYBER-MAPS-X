# Third-party data, services and software

This project does not bundle third-party map tiles, map databases, imagery, terrain files, 3D models or datasets. The initial application requests these resources at runtime.

| Component / data | Use | Attribution / license notes |
|---|---|---|
| MapLibre GL JS | Web map renderer | BSD-3-Clause; see the installed package metadata and upstream license. |
| SunCalc | Solar and lunar position calculations | BSD-2-Clause; see the installed package metadata and upstream license. |
| OpenFreeMap Liberty style and vector tiles | Map style, OSM-derived vector features including mapped building footprints/heights | Follow the current OpenFreeMap service terms and the style's attribution. OpenStreetMap-derived data is © OpenStreetMap contributors and is available under ODbL; attribution must remain visible. |
| OpenStreetMap / Nominatim | Geocoding and map data | OSM data © OpenStreetMap contributors, ODbL. Nominatim public service has a usage policy; do not bulk-query or treat it as a production SLA. |
| OSRM public demo routing service | Driving route calculation | Public demo service; subject to its usage policy and availability. Replace with a self-hosted or contracted routing service for production/high-volume use. |

Third-party services can change terms, endpoints, availability and attribution requirements. Before redistributing cached or downloaded tiles, vector data, models, imagery or datasets, audit the exact source license and its attribution requirements. Apache-2.0 for this repository's original code does not relicense those external materials.
