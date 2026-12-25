# planmap-landuse-hectares

Summarize mapped hectares by land use. Requires Node.js 18+.

## How it works

```text
Parcel areas in m²  →  group by land use  →  total hectares in CSV
```

![Two housing parcels of 5,000 and 10,000 m² total 1.5 hectares.](docs/example.png)

## Install from GitHub

```sh
npm install --global github:mashudarif37/planmap-landuse-hectares
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-landuse-hectares use area_m2 < layer.geojson > result.csv
```

Supply a text category and area in square metres. Invalid rows stop the calculation. Load the CSV into QGIS as a table without geometry.
