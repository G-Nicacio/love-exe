import { cutscene } from './data/cutscene'

export interface VoiceSnapshot {
  time: number
  ended: boolean
  failed: boolean
  playing: boolean
}

export function releaseHasEnded(voice: VoiceSnapshot | null, elapsed: number) {
  return Boolean(voice?.ended || (voice?.failed && elapsed >= cutscene.releaseDuration))
}

export type CutsceneStage = 'pause' | 'revelation' | 'gap' | 'release' | 'shatter'

// As rachaduras acompanham a cena inteira, não os 3,1s do efeito sonoro inicial.
export function crackProgress(stage: CutsceneStage, elapsed: number, voice: VoiceSnapshot | null) {
  const speechTime = voice && !voice.failed ? voice.time : elapsed
  const fraction = (time: number, duration: number) => Math.max(0, Math.min(1, time / Math.max(.001, duration)))
  switch (stage) {
    case 'pause': return .025 + .095 * fraction(elapsed, cutscene.pause)
    case 'revelation': return .12 + .56 * fraction(speechTime, cutscene.revelationDuration)
    case 'gap': return .68 + .02 * fraction(elapsed, cutscene.gap)
    case 'release': return .70 + .299 * fraction(speechTime, cutscene.releaseDuration)
    case 'shatter': return 1
  }
}
