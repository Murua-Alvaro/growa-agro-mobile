# Growa Agro Mobile v0.3

React Native + Expo. Browser preview: `/studio.html`.

DGSIAP data source: audited public Sinaloa analysis pack (2003–2025), 8,217 crop rows, 637 detailed 2025 records. Water: historical V9 archive plus read-only public API. NDVI: public NOAA VIIRS product mirrored per state at build time, optional failures shown explicitly. The map plot is schematic; the original full geographic viewer can be opened separately or embedded in web. No forecasts or live water telemetry are inferred.

Run `npm install`, `npm run build:web`. The build validates source coverage and published assets. Exported CSVs respect selected filters. The Studio tests CSS viewports, not the actual OS. Native builds remain separate. No credentials belong in this public repository.
