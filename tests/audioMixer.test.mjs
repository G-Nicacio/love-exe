import { afterEach, describe, expect, it, vi } from 'vitest'
import { AudioMixer } from '../src/audioMixer.ts'

function fakeContext() {
  const gains = [], sources = []
  const context = {
    currentTime: 2, state: 'running', destination: {},
    createGain() {
      const node = { gain: { setTargetAtTime: vi.fn() }, connect: vi.fn(), disconnect: vi.fn() }
      gains.push(node); return node
    },
    createMediaElementSource: vi.fn(() => ({ connect: target => target, disconnect: vi.fn() })),
    createBufferSource() {
      const source = { connect: vi.fn(), disconnect: vi.fn(), start: vi.fn(), stop: vi.fn() }
      sources.push(source); return source
    },
    decodeAudioData: vi.fn(async () => ({ decoded: true })), close: vi.fn(async () => {}),
  }
  return { context, gains, sources }
}
afterEach(() => vi.unstubAllGlobals())
describe('mixagem de áudio', () => {
  it('mantém o volume base da voz independente do slider, respeitando o mute geral', () => {
    const { context, gains } = fakeContext()
    const mixer = new AudioMixer(context)
    mixer.attachVoice({ volume:1 }, .8)
    mixer.attachMusic({ volume:1 })
    mixer.setSettings(0,false)
    expect(gains[1].gain.setTargetAtTime).toHaveBeenLastCalledWith(.8,2,.015)
    expect(gains[2].gain.setTargetAtTime).toHaveBeenLastCalledWith(0,2,.015)
    mixer.setSettings(1,true)
    expect(gains[1].gain.setTargetAtTime).toHaveBeenLastCalledWith(0,2,.015)
    mixer.setSettings(.5,false)
    expect(gains[1].gain.setTargetAtTime).toHaveBeenLastCalledWith(.8,2,.015)
    mixer.dispose()
  })
  it('slider zero silencia ambas as músicas sem reduzir os efeitos; mute silencia todos', () => {
    const { context, gains } = fakeContext()
    const mixer = new AudioMixer(context)
    const hotline = { volume: .35 }, treachery = { volume: .1 }
    mixer.attachMusic(hotline); mixer.attachMusic(treachery,.22)
    mixer.setSettings(.5,false)
    expect(gains[1].gain.setTargetAtTime).toHaveBeenLastCalledWith(.5,2,.015)
    expect(gains[2].gain.setTargetAtTime).toHaveBeenLastCalledWith(.11,2,.015)
    mixer.setSettings(0,false)
    for (const node of gains.slice(1)) expect(node.gain.setTargetAtTime).toHaveBeenLastCalledWith(0,2,.015)
    expect(gains[0].gain.setTargetAtTime).toHaveBeenLastCalledWith(1,2,.015)
    expect(hotline.volume).toBe(1) // o ajuste usa GainNode, não HTMLMediaElement.volume
    mixer.setSettings(.5,true)
    for (const node of gains) expect(node.gain.setTargetAtTime).toHaveBeenLastCalledWith(0,2,.015)
    expect(hotline.muted).toBe(true)
    mixer.dispose()
  })
  it('usa efeito já decodificado e deixa a quebra terminar ao parar só as rachaduras', async () => {
    vi.stubGlobal('fetch',vi.fn(async () => ({ ok:true, arrayBuffer:async () => new ArrayBuffer(2) })))
    const { context, sources } = fakeContext()
    const mixer = new AudioMixer(context)
    await Promise.all([mixer.prepareEffect('/slow.mp4'), mixer.prepareEffect('/glass.mp4')])
    expect(mixer.playEffect('/slow.mp4')).toBe(true)
    mixer.stopEffect('/slow.mp4')
    expect(mixer.playEffect('/glass.mp4')).toBe(true)
    mixer.stopEffect('/slow.mp4') // limpeza da cena não interrompe a quebra
    mixer.setSettings(0,false)
    expect(sources[1].start).toHaveBeenCalledOnce()
    expect(sources[1].stop).not.toHaveBeenCalled()
    mixer.stopEffects() // reinício/aceite deve cancelar os sons restantes
    expect(sources[1].stop).toHaveBeenCalledOnce()
    mixer.dispose()
  })
  it('aplica ganho reduzido ao estalo sem alterar os demais efeitos ou seguir o slider', async () => {
    vi.stubGlobal('fetch',vi.fn(async () => ({ ok:true, arrayBuffer:async () => new ArrayBuffer(2) })))
    const { context, gains, sources } = fakeContext()
    const mixer = new AudioMixer(context)
    await Promise.all([mixer.prepareEffect('/crack.mp4'), mixer.prepareEffect('/shatter.mp4')])
    expect(mixer.playEffect('/crack.mp4', .3)).toBe(true)
    expect(mixer.playEffect('/shatter.mp4')).toBe(true)
    expect(gains[1].gain.value).toBe(.3)
    expect(gains[2].gain.value).toBe(1)
    mixer.setSettings(0, false)
    expect(gains[1].gain.value).toBe(.3)
    expect(gains[0].gain.setTargetAtTime).toHaveBeenLastCalledWith(1,2,.015)
    sources[0].onended()
    expect(gains[1].disconnect).toHaveBeenCalledOnce()
    mixer.dispose()
  })
  it('mantém fallback HTML para efeitos ainda não decodificados e cancela carregamentos ao sair', async () => {
    let resolve
    let signal
    vi.stubGlobal('fetch',vi.fn((_url,options) => { signal=options.signal; return new Promise(r => { resolve=r }) }))
    const { context } = fakeContext()
    const mixer = new AudioMixer(context)
    const pending = mixer.prepareEffect('/glass.mp4')
    expect(mixer.playEffect('/glass.mp4')).toBe(false)
    mixer.dispose()
    expect(signal.aborted).toBe(true)
    resolve({ ok:true, arrayBuffer:async () => new ArrayBuffer(2) })
    await pending
    expect(mixer.playEffect('/glass.mp4')).toBe(false)
  })
})
