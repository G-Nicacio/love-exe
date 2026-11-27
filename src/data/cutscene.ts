import { media } from './media'
// A quebra é disparada pelo fim real de kudakero.m4a, não por um offset na fala.
const pause = 1.2
const revelationDuration = 5.9521875
const crackDuration = 8.0416666
const releaseDuration = 3.5201041
const gap = Math.max(0, crackDuration - revelationDuration - releaseDuration)
const releaseStart = pause + revelationDuration + gap
const tail = 1.8
const duration = releaseStart + releaseDuration + tail
export const cutscene = {
  audio: media.revelation, pause, gap, crackDuration, releaseDuration, tail, duration,
  tensionStart: 45,
  captions: [
    { start:0, end:pause, text:'' },
    { start:pause, end:pause+revelationDuration, text:'Desde quando você achou que eu não estava usando Kyōka Suigetsu?' },
    { start:pause+revelationDuration, end:releaseStart, text:'' },
    { start:releaseStart, end:releaseStart+releaseDuration, text:'Quebre-se. Kyōka Suigetsu.' },
    { start:releaseStart+releaseDuration, end:duration, text:'' },
  ],
}
