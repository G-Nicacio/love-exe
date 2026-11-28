// Músicas, falas e efeitos têm controles de ganho independentes.
export class AudioMixer {
  private music = new Map<HTMLAudioElement, { source: MediaElementAudioSourceNode; gain: GainNode; level: number }>()
  private voices = new Map<HTMLAudioElement, { source: MediaElementAudioSourceNode; gain: GainNode; level: number }>()
  private effectGain: GainNode
  private buffers = new Map<string, AudioBuffer>()
  private loading = new Set<string>()
  private playing = new Map<string, AudioBufferSourceNode>()
  private requests = new AbortController()
  private disposed = false
  private volume = .5
  private muted = false

  constructor(readonly context: AudioContext) {
    this.effectGain = context.createGain()
    this.effectGain.connect(context.destination)
  }

  attachMusic(track: HTMLAudioElement, level = 1) {
    if (this.music.has(track)) return
    const gain = this.context.createGain()
    const source = this.context.createMediaElementSource(track)
    source.connect(gain).connect(this.context.destination)
    this.music.set(track, { source, gain, level })
    track.volume = 1
    this.setSettings(this.volume, this.muted)
  }

  attachVoice(track: HTMLAudioElement, level: number) {
    if (this.voices.has(track)) return
    const gain = this.context.createGain()
    const source = this.context.createMediaElementSource(track)
    source.connect(gain).connect(this.context.destination)
    this.voices.set(track, { source, gain, level })
    track.volume = 1
    this.setSettings(this.volume, this.muted)
  }

  setSettings(volume: number, muted: boolean) {
    this.volume = volume
    this.muted = muted
    for (const [track, { gain, level }] of this.music) {
      track.volume = 1
      track.muted = muted
      gain.gain.setTargetAtTime(muted ? 0 : volume * level, this.context.currentTime, .015)
    }
    for (const [track, { gain, level }] of this.voices) {
      track.volume = 1
      track.muted = muted
      gain.gain.setTargetAtTime(muted ? 0 : level, this.context.currentTime, .015)
    }
    // Efeitos seguem só o mute geral, nunca o slider das músicas.
    this.effectGain.gain.setTargetAtTime(muted ? 0 : 1, this.context.currentTime, .015)
  }

  async prepareEffect(url: string) {
    if (this.loading.has(url) || this.disposed) return
    this.loading.add(url)
    try {
      const response = await fetch(url, { signal: this.requests.signal })
      if (!response.ok) throw new Error('Mídia indisponível')
      const buffer = await this.context.decodeAudioData(await response.arrayBuffer())
      if (!this.disposed) this.buffers.set(url, buffer)
    } catch {
      // O elemento HTML pré-carregado é o fallback para formatos não decodificáveis.
      this.loading.delete(url)
    }
  }

  playEffect(url: string, level = 1) {
    const buffer = this.buffers.get(url)
    if (!buffer || this.disposed || this.context.state !== 'running') return false
    this.playing.get(url)?.stop()
    const source = this.context.createBufferSource()
    const gain = this.context.createGain()
    gain.gain.value = level
    source.buffer = buffer
    source.connect(gain)
    gain.connect(this.effectGain)
    this.playing.set(url, source)
    source.onended = () => {
      if (this.playing.get(url) === source) this.playing.delete(url)
      source.disconnect()
      gain.disconnect()
    }
    source.start()
    return true
  }

  stopEffect(url: string) {
    const source = this.playing.get(url)
    this.playing.delete(url)
    source?.stop()
  }

  stopEffects() {
    for (const url of [...this.playing.keys()]) this.stopEffect(url)
  }

  dispose() {
    this.disposed = true
    this.requests.abort()
    this.stopEffects()
    for (const { source, gain } of this.music.values()) { source.disconnect(); gain.disconnect() }
    for (const { source, gain } of this.voices.values()) { source.disconnect(); gain.disconnect() }
    this.music.clear()
    this.voices.clear()
    this.buffers.clear()
    this.effectGain.disconnect()
    void this.context.close()
  }
}
