export interface GlassPoint { x: number; y: number }
export const glassImpact = { x: 520, y: 310 }
const width = 1000, height = 700

// Células irregulares: cada pedaço compartilha suas bordas com os vizinhos.
// Geometria determinística para que os pedaços não mudem durante a cena.
const sites: GlassPoint[] = Array.from({ length: 20 }, (_, i) => ({
  x: (i % 5 + .5) * 200 + Math.sin(i * 17 + 3) * 72,
  y: (Math.floor(i / 5) + .5) * 175 + Math.cos(i * 13 + 7) * 58,
})).concat([{ x: 497, y: 298 }, { x: 544, y: 284 }, { x: 529, y: 335 }, { x: 480, y: 342 }])

function clip(polygon: GlassPoint[], a: number, b: number, c: number) {
  const result: GlassPoint[] = []
  for (let i = 0; i < polygon.length; i++) {
    const from = polygon[i], to = polygon[(i + 1) % polygon.length]
    const df = a * from.x + b * from.y - c
    const dt = a * to.x + b * to.y - c
    if (df <= 0) result.push(from)
    if ((df <= 0) !== (dt <= 0)) {
      const t = df / (df - dt)
      result.push({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t })
    }
  }
  return result
}

export const glassShards = sites.map((site, index) => {
  let polygon = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }]
  for (const other of sites) {
    if (other === site) continue
    polygon = clip(polygon, other.x - site.x, other.y - site.y,
      (other.x ** 2 + other.y ** 2 - site.x ** 2 - site.y ** 2) / 2)
  }
  const center = polygon.reduce((sum, point) => ({ x: sum.x + point.x / polygon.length, y: sum.y + point.y / polygon.length }), { x: 0, y: 0 })
  const distance = Math.hypot(center.x - glassImpact.x, center.y - glassImpact.y)
  return {
    polygon, center,
    points: polygon.map(p => `${p.x},${p.y}`).join(' '),
    clipPath: `polygon(${polygon.map(p => `${p.x / 10}% ${p.y / 7}%`).join(',')})`,
    delay: .015 + distance / 600 * .12,
    duration: 1.15 + (index % 5) * .055,
    drift: (center.x - glassImpact.x) / 1000 * 36,
    lift: -3 - (index % 4) * 2.5,
    turn: Math.sin(index * 9) * 42,
    refract: index % 2 ? 1.4 : -1.4,
    revealAt: Math.min(.75, distance / 800),
  }
})
