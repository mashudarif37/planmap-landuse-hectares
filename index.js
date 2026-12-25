module.exports = function transform(layer, group, area) {
  if (layer?.type !== 'FeatureCollection' || !Array.isArray(layer.features)) {
    throw new Error('Expected a GeoJSON FeatureCollection')
  }
  const totals = new Map()
  for (const feature of layer.features) {
    const props = feature.properties ?? {}
    const label = props[group]
    const sqm = props[area]
    if (typeof label !== 'string' || !label.trim() || !Number.isFinite(sqm) || sqm < 0) {
      throw new Error('Each feature needs a land-use label and a nonnegative numeric area in square metres')
    }
    totals.set(label, (totals.get(label) ?? 0) + sqm / 10000)
  }
  return [...totals].map(([land_use, hectares]) => ({ land_use, hectares }))
}
