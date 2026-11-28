import { describe, expect, it } from 'vitest'
import { transition } from './machine'
import type { Phase } from './machine'
import { isCorrect, normalizeAnswer, puzzles } from './data/puzzles'
import { slides, slideEntrances } from './data/slides'
import { cutscene } from './data/cutscene'
import { media } from './data/media'
import { crackProgress, releaseHasEnded } from './audioTimeline'

describe('fluxo completo', () => {
  it('permite vitória imediata e respeita encerramento após a cena', () => {
    let phase: Phase = transition('entry', 'START')
    phase = transition(phase, 'SLIDES_DONE')
    expect(transition(phase, 'YES')).toBe('victory')
    for (const event of ['CHALLENGE', 'SOLVED', 'NO', 'SCENE_DONE', 'EXIT'] as const) phase = transition(phase, event)
    expect(phase).toBe('exit')
    expect(transition(phase, 'RESTART')).toBe('entry')
  })
  it('não permite saltar etapas com eventos inválidos', () => {
    expect(transition('entry', 'SOLVED')).toBe('entry')
    expect(transition('puzzles', 'YES')).toBe('puzzles')
    expect(transition('cutscene', 'EXIT')).toBe('exit')
    expect(transition('lastChance', 'YES')).toBe('victory')
  })
})
describe('respostas e dados da experiência', () => {
  it('tolera caixa, espaços e acentos sem aceitar respostas vazias', () => {
    expect(normalizeAnswer('  TÁR TARUGAS  ')).toBe('tartarugas')
    for (const [i, answer] of ['5', '20', ' G a T o ', 'TÁRTARUGAS'].entries()) {
      expect(isCorrect(answer, puzzles[i])).toBe(true)
      expect(isCorrect('', puzzles[i])).toBe(false)
      expect(isCorrect('não sei', puzzles[i])).toBe(false)
      expect(puzzles[i].hints).toHaveLength(3)
    }
  })
  it('mantém aproximadamente um minuto e silêncio antes dos gatos', () => {
    expect(slides).toHaveLength(12)
    expect(slides.reduce((sum, slide) => sum + slide.duration, 0)).toBe(66000)
    const serious = slides.findIndex(slide => slide.silent)
    expect(slides[serious].duration).toBe(4000)
    expect(slides[serious].images).toBeUndefined()
    expect(slides[serious].subtitle).toBeUndefined()
    expect(slides[serious + 1].cats).toBe(true)
    expect(slides[serious + 1].silent).toBeUndefined()
  })
  it('inclui as três fotos de cozinheiro imediatamente antes dos idiomas', () => {
    const cooking = slides.findIndex(slide => slide.red === 'COZINHAR')
    expect(cooking).toBeGreaterThan(-1)
    expect(slides[cooking + 1].title).toBe('FALO')
    expect(slides[cooking].images).toHaveLength(3)
    expect(slides[cooking].subtitle).toBe('(comida pode nao ficar boa mas fogo na casa eu nunca coloquei)')
  })
  it('mantém legendas contíguas até o fim da cena', () => {
    expect(cutscene.captions[0].start).toBe(0)
    cutscene.captions.slice(1).forEach((caption, i) => expect(caption.start).toBe(cutscene.captions[i].end))
    expect(cutscene.captions.at(-1)?.end).toBe(cutscene.duration)
  })
  it('reserva toda a fala de liberação antes da quebra e configura Treachery em 45s', () => {
    expect(cutscene.captions[3].end - cutscene.captions[3].start).toBeCloseTo(cutscene.releaseDuration, 5)
    expect(cutscene.tensionStart).toBe(45)
    expect(decodeURIComponent(media.crack)).toContain('Glass breaking sound _ Breaking glass sound effect #shorts.mp4')
    expect(media.crack).toContain('%23shorts')
    expect(decodeURIComponent(media.shatter)).toContain('glass crack effect')
    expect(decodeURIComponent(media.victoryGif)).toContain('gatinhos pulando.gif')
  })
  it('não quebra durante kudakero ou buffering; quebra no fim real ou após falha de áudio', () => {
    const playing = { time: .45, playing: true, ended: false, failed: false }
    expect(releaseHasEnded(playing, .45)).toBe(false)
    expect(releaseHasEnded({ ...playing, playing: false }, 30)).toBe(false)
    expect(releaseHasEnded({ ...playing, ended: true }, 3.6)).toBe(true)
    expect(releaseHasEnded({ ...playing, failed: true }, 0)).toBe(false)
    expect(releaseHasEnded({ ...playing, failed: true }, 4)).toBe(true)
  })
  it('continua desenhando as rachaduras depois que o estalo termina e durante as duas falas', () => {
    const snapshot = (time: number) => ({ time, playing: true, ended: false, failed: false })
    const progress = [
      crackProgress('pause', 0, null),
      crackProgress('pause', cutscene.pause, null),
      crackProgress('revelation', 1.9, snapshot(1.9)), // estalo de 3,1s já terminou
      crackProgress('revelation', 4, snapshot(4)),
      crackProgress('revelation', cutscene.revelationDuration, snapshot(cutscene.revelationDuration)),
      crackProgress('gap', 0, null),
      crackProgress('release', 0, snapshot(0)),
      crackProgress('release', 2, snapshot(2)),
      crackProgress('release', cutscene.releaseDuration, snapshot(cutscene.releaseDuration)),
      crackProgress('shatter', 0, null),
    ]
    progress.slice(1).forEach((value, i) => expect(value).toBeGreaterThanOrEqual(progress[i]))
    expect(progress[3]).toBeGreaterThan(progress[2])
    expect(progress[7]).toBeGreaterThan(progress[6])
    expect(progress[8]).toBeLessThan(1)
    expect(progress[9]).toBe(1)
    expect(crackProgress('release', 30, { ...snapshot(2), playing: false })).toBe(progress[7])
    expect(crackProgress('release', 2, { ...snapshot(0), failed: true })).toBe(progress[7])
  })
  it('define uma entrada para cada imagem, inclusive slides com mais de duas', () => {
    slides.forEach((slide,i) => expect(slideEntrances[i]).toHaveLength(slide.cats ? 3 : slide.images?.length ?? 0))
  })
})

