import { useCallback, useEffect, useRef, useState } from 'react'
import { media } from './data/media'
import { cutscene } from './data/cutscene'
import { AudioMixer } from './audioMixer'
export const MUSIC_PATH = media.music
// Volume fixo das duas falas: 0 = silêncio, 1 = original. Independente das músicas.
export const VOICE_BASE_VOLUME = .7
// O novo estalo inicial é bem mais alto que os demais efeitos.
export const CRACK_BASE_VOLUME = .3
export type Effect = 'acerto' | 'vitoria' | 'vidro' | 'risada' | 'rachadura'
const effectPaths: Record<Effect, string> = {
  acerto: '/assets/audio/acerto.wav', vitoria: media.victory,
  vidro: media.shatter, risada: media.laugh, rachadura: media.crack,
}
export function useAudio() {
  const music = useRef<HTMLAudioElement | null>(null)
  const voice = useRef<HTMLAudioElement | null>(null)
  const tension = useRef<HTMLAudioElement | null>(null)
  const effects = useRef(new Map<Effect, HTMLAudioElement>())
  const mixer = useRef<AudioMixer | null>(null)
  const [volume, setVolume] = useState(.35)
  const [muted, setMuted] = useState(false)
  const [musicStatus, setMusicStatus] = useState<'idle'|'loading'|'playing'|'paused'|'missing'|'blocked'>('idle')
  const [audioError, setAudioError] = useState(false)
  const intent = useRef(false)
  const tensionIntent = useRef(false)
  const settings = useRef({ volume, muted })
  settings.current = { volume, muted }
  useEffect(() => {
    const track = new Audio(MUSIC_PATH); track.loop = true; track.preload = 'metadata'
    track.onplaying = () => { if (intent.current) setMusicStatus('playing'); else track.pause() }
    track.onpause = () => setMusicStatus(status => status === 'missing' ? status : 'paused')
    track.onerror = () => setMusicStatus('missing')
    music.current = track
    voice.current = new Audio(media.revelation)
    tension.current = new Audio(media.tension); tension.current.loop = true
    tension.current.preload = 'metadata'
    tension.current.onplaying = () => { if (!tensionIntent.current) tension.current?.pause() }
    for (const [name, path] of Object.entries(effectPaths)) {
      const effect = new Audio(path)
      effect.preload = 'auto'
      effects.current.set(name as Effect, effect)
    }
    return () => {
      intent.current = false
      tensionIntent.current = false
      for (const audio of [track, voice.current, tension.current, ...effects.current.values()]) {
        if (audio) { audio.pause(); audio.onloadedmetadata = null; audio.onplaying = null; audio.onpause = null; audio.onerror = null; audio.removeAttribute('src'); audio.load() }
      }
      effects.current.clear()
      mixer.current?.dispose()
      mixer.current = null
    }
  }, [])
  useEffect(() => {
    if (voice.current) { voice.current.volume = mixer.current ? 1 : VOICE_BASE_VOLUME; voice.current.muted = muted }
    for (const [name, track] of effects.current) {
      track.volume = name === 'rachadura' ? CRACK_BASE_VOLUME : 1
      track.muted = muted
    }
    if (mixer.current) mixer.current.setSettings(volume, muted)
    else {
      if (music.current) { music.current.volume = volume; music.current.muted = muted }
      if (tension.current) { tension.current.volume = volume * .22; tension.current.muted = muted }
    }
  }, [volume, muted])
  const unlock = useCallback(() => {
    if (!mixer.current && 'AudioContext' in window && music.current && tension.current) {
      const bus = new AudioMixer(new AudioContext())
      mixer.current = bus
      bus.attachMusic(music.current)
      bus.attachMusic(tension.current, .22)
      if (voice.current) bus.attachVoice(voice.current, VOICE_BASE_VOLUME)
      bus.setSettings(settings.current.volume, settings.current.muted)
      for (const path of Object.values(effectPaths)) void bus.prepareEffect(path)
    }
    if (mixer.current?.context.state === 'suspended') void mixer.current.context.resume().catch(() => setAudioError(true))
  }, [])
  useEffect(() => {
    // Executado no gesto real, inclusive ao ajustar o slider no celular.
    document.addEventListener('pointerdown', unlock)
    document.addEventListener('pointerup', unlock)
    document.addEventListener('keydown', unlock)
    return () => {
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('pointerup', unlock)
      document.removeEventListener('keydown', unlock)
    }
  }, [unlock])
  const play = useCallback((track: HTMLAudioElement | null, level = 1) => {
    if (!track) return
    const isMusic = track === music.current || track === tension.current
    track.volume = isMusic ? (mixer.current ? 1 : settings.current.volume * level) : track === voice.current ? (mixer.current ? 1 : VOICE_BASE_VOLUME) : level
    track.muted = settings.current.muted
    void track.play().catch(error => { if (!(error instanceof DOMException && error.name === 'AbortError')) setAudioError(true) })
  }, [])
  const start = useCallback(() => {
    intent.current = true
    const track = music.current
    if (!track || (!track.paused && track.readyState >= 3)) return
    track.volume = mixer.current ? 1 : settings.current.volume; track.muted = settings.current.muted
    setMusicStatus('loading')
    void track.play().then(() => { if (!intent.current) track.pause() }).catch(error => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setMusicStatus(error instanceof DOMException && error.name === 'NotAllowedError' ? 'blocked' : 'missing')
    })
  }, [])
  const retry = () => { music.current?.load(); start() }
  const stopMusic = useCallback(() => { intent.current = false; music.current?.pause() }, [])
  const stopVoice = useCallback(() => voice.current?.pause(), [])
  const stopTension = useCallback(() => {
    tensionIntent.current = false
    if (tension.current) { tension.current.onloadedmetadata = null; tension.current.pause() }
  }, [])
  const stopEffects = useCallback(() => { effects.current.forEach(track => track.pause()); mixer.current?.stopEffects() }, [])
  const stopCracking = useCallback(() => {
    effects.current.get('rachadura')?.pause()
    mixer.current?.stopEffect(effectPaths.rachadura)
  }, [])
  const effect = useCallback((name: Effect) => {
    // Um canal por efeito: spam de ajuda nunca empilha a mesma risada.
    const track = effects.current.get(name)
    if (!track) return
    track.pause()
    mixer.current?.stopEffect(effectPaths[name])
    if (name === 'vidro') stopCracking()
    const level = name === 'rachadura' ? CRACK_BASE_VOLUME : 1
    if (mixer.current?.playEffect(effectPaths[name], level)) return
    track.currentTime = 0
    track.onerror = () => setAudioError(true)
    play(track, level)
  }, [play, stopCracking])
  const narration = useCallback((release = false) => {
    const track = voice.current
    if (!track) return
    track.pause(); track.src = release ? media.release : media.revelation; track.load(); play(track)
  }, [play])
  const startTension = useCallback(() => {
    const track = tension.current
    if (!track) return
    tensionIntent.current = true
    const begin = () => {
      track.onloadedmetadata = null
      if (!tensionIntent.current) return
      track.currentTime = cutscene.tensionStart
      play(track,.22)
    }
    // Espera os metadados para que o seek funcione também no Safari/mobile.
    if (track.readyState >= 1) begin()
    else { track.onloadedmetadata = begin; track.load() }
  }, [play])
  const voiceSnapshot = useCallback(() => {
    const track = voice.current
    return track ? { time: track.currentTime, ended: track.ended, failed: Boolean(track.error), playing: !track.paused } : null
  }, [])
  return { volume, setVolume, muted, setMuted, musicStatus, audioError, start, retry, stopMusic, stopVoice, stopTension, stopEffects, stopCracking, effect, narration, startTension, voiceSnapshot }
}
