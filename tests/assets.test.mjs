import { it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { cats, media } from '../src/data/media.ts'
import { slides } from '../src/data/slides.ts'

it('usa apenas mídias locais existentes, incluindo nomes com espaços e emojis', () => {
  const paths = [...Object.values(media), ...cats.map(cat => cat.image), ...slides.flatMap(slide => slide.images ?? [])]
  for (const path of paths) expect(existsSync(`public${decodeURIComponent(path)}`), path).toBe(true)
  expect(cats.map(cat => cat.name)).toEqual(['Nyx', 'Zeus', 'Afrodite'])
})
