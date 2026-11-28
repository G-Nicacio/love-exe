import { describe, expect, it } from 'vitest'
import { glassShards } from './glassGeometry'

describe('fragmentos do vidro', () => {
  it('cobre a tela inteira sem buracos ou sobreposição de área', () => {
    const area = glassShards.reduce((total,{ polygon }) => total + Math.abs(polygon.reduce((sum,p,i) => {
      const q = polygon[(i+1)%polygon.length]
      return sum + p.x*q.y - q.x*p.y
    },0))/2,0)
    expect(area).toBeCloseTo(1000*700,4)
    for (const { polygon } of glassShards) {
      expect(polygon.length).toBeGreaterThanOrEqual(3)
      for (const point of polygon) {
        expect(point.x).toBeGreaterThanOrEqual(0)
        expect(point.x).toBeLessThanOrEqual(1000)
        expect(point.y).toBeGreaterThanOrEqual(0)
        expect(point.y).toBeLessThanOrEqual(700)
      }
    }
  })
  it('forma polígonos variados e termina a queda antes de sair da cena', () => {
    expect(glassShards.filter(shard => shard.polygon.length > 3).length).toBeGreaterThan(18)
    for (const shard of glassShards) {
      expect(shard.duration + shard.delay).toBeLessThan(1.8)
      expect(Number.isFinite(shard.drift)).toBe(true)
    }
  })
})
