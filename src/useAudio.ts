import { useCallback, useEffect, useRef, useState } from 'react'
import { media } from './data/media'
import { cutscene } from './data/cutscene'
export const MUSIC_PATH = media.music
export type Effect = 'acerto' | 'vitoria' | 'vidro' | 'risada' | 'rachadura'
export function useAudio() {
  const music = useRef<HTMLAudioElement | null>(null)
  const voice = useRef<HTMLAudioElement | null>(null)
  const tension = useRef<HTMLAudioElement | null>(null)
  const effects = useRef(new Map<Effect, HTMLAudioElement>())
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
    return () => {
      intent.current = false
      tensionIntent.current = false
      for (const audio of [track, voice.current, tension.current, ...effects.current.values()]) {
        if (audio) { audio.pause(); audio.onloadedmetadata = null; audio.onplaying = null; audio.onpause = null; audio.onerror = null; audio.removeAttribute('src'); audio.load() }
      }
      effects.current.clear()
    }
  }, [])
  useEffect(() => {
    for (const track of [music.current, voice.current, ...effects.current.values()]) {
      if (track) { track.volume = volume; track.muted = muted }
    }
    if (tension.current) { tension.current.volume = volume * .22; tension.current.muted = muted }
  }, [volume, muted])
  const play = useCallback((track: HTMLAudioElement | null, level = 1) => {
    if (!track) return
    track.volume = settings.current.volume * level; track.muted = settings.current.muted
    void track.play().catch(error => { if (!(error instanceof DOMException && error.name === 'AbortError')) setAudioError(true) })
  }, [])
  const start = useCallback(() => {
    intent.current = true
    const track = music.current
    if (!track || (!track.paused && track.readyState >= 3)) return
    track.volume = settings.current.volume; track.muted = settings.current.muted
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
  const stopEffects = useCallback(() => { effects.current.forEach(track => track.pause()) }, [])
  const effect = useCallback((name: Effect) => {
    // Um canal por efeito: spam de ajuda nunca empilha a mesma risada.
    effects.current.get(name)?.pause()
    if (name === 'vidro') effects.current.get('rachadura')?.pause()
    const paths: Record<Effect,string> = { acerto: '/assets/audio/acerto.wav', vitoria: media.victory, vidro: media.shatter, risada: media.laugh, rachadura: media.crack }
    const track = new Audio(paths[name]); effects.current.set(name,track)
    track.onerror = () => setAudioError(true)
    play(track)
  }, [play])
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
  return { volume, setVolume, muted, setMuted, musicStatus, audioError, start, retry, stopMusic, stopVoice, stopTension, stopEffects, effect, narration, startTension, voiceSnapshot }
}
