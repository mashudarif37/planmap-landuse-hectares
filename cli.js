#!/usr/bin/env node
const fs = require('node:fs')
const transform = require('./index.js')

try {
  const args = process.argv.slice(2)
  if (args.length !== 2) throw new Error('Usage: planmap-landuse-hectares use area_m2 < layer.geojson')
  const layer = JSON.parse(fs.readFileSync(0, 'utf8'))
  const result = transform(layer, ...args)
  const lines = ['land_use,hectares']
  for (const { land_use, hectares } of result) {
    lines.push('"' + land_use.replaceAll('"', '""') + '",' + hectares)
  }
  process.stdout.write(lines.join('\n') + '\n')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
