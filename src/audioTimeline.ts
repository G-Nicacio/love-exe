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
