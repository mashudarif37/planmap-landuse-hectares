# planmap-landuse-hectares

Summarize mapped hectares by land use. Requires Node.js 18+.

## Install from GitHub

Replace `OWNER` with the GitHub account hosting this repository.

```sh
npm install --global github:OWNER/planmap-landuse-hectares
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-landuse-hectares use area_m2 < layer.geojson > result.csv
```

Supply a text category and area in square metres. Invalid rows stop the calculation. Load the CSV into QGIS as a table without geometry.
