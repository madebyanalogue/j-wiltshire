function cross(o, a, b) {
  return (a.lng - o.lng) * (b.lat - o.lat) - (a.lat - o.lat) * (b.lng - o.lng)
}

export function convexHull(points) {
  const pts = (points || [])
    .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng))
    .sort((a, b) => a.lng - b.lng || a.lat - b.lat)

  if (pts.length <= 2) return pts

  const lower = []
  for (const point of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) {
      lower.pop()
    }
    lower.push(point)
  }

  const upper = []
  for (let i = pts.length - 1; i >= 0; i -= 1) {
    const point = pts[i]
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) {
      upper.pop()
    }
    upper.push(point)
  }

  lower.pop()
  upper.pop()
  return lower.concat(upper)
}

export function paddedHull(points, padding = 0.12) {
  const hull = convexHull(points)
  if (hull.length < 3) return hull

  const centroid = hull.reduce(
    (acc, point) => ({ lat: acc.lat + point.lat, lng: acc.lng + point.lng }),
    { lat: 0, lng: 0 },
  )
  centroid.lat /= hull.length
  centroid.lng /= hull.length

  return hull.map((point) => ({
    lat: centroid.lat + (point.lat - centroid.lat) * (1 + padding),
    lng: centroid.lng + (point.lng - centroid.lng) * (1 + padding),
  }))
}

export function toLatLngPoints(locations) {
  return (locations || [])
    .map((location) => ({
      name: location.name,
      lat: Number(location.latitude ?? location.lat),
      lng: Number(location.longitude ?? location.lng),
    }))
    .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng))
}
