// Recursos originais, gerados localmente. Nenhuma mídia de terceiros.
// Execute `node scripts/generate-placeholders.mjs` para regenerar.
import { mkdirSync, writeFileSync } from 'node:fs'

for (const folder of ['images', 'memes', 'audio']) mkdirSync(`public/assets/${folder}`, { recursive: true })
const colors = ['#e6b57e', '#a0aaa6', '#4a494c']
function cat(color, label, help = false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" rx="12" fill="#ece2d5"/><path d="M70 126 65 42 130 89Q150 80 174 89L235 42 230 126Q275 244 150 255Q25 244 70 126" fill="${color}"/><path d="m76 65 7 52 33-24m70 0 33 24 6-52" fill="#e7a6a3"/><path d="m100 156 21-8m58 0 21 8" stroke="#302e30" stroke-width="8" stroke-linecap="round"/><path d="m137 178 13 14 13-14Z" fill="#c4787b"/><path d="M125 199Q150 225 175 199" fill="none" stroke="#302e30" stroke-width="5"/><path d="m55 181 53 6m-53 15 53-5m84-10 53-6m-53 16 53 5" stroke="#302e30" stroke-width="3"/>${help ? '<path d="M192 260q85-35 90-5l-17 20-54 12" fill="#e6b57e" stroke="#8e6748" stroke-width="3"/><text x="225" y="45" font-size="24" font-family="monospace" fill="#bd3e5a">HA HA</text>' : ''}<text x="150" y="283" text-anchor="middle" font-size="11" font-family="monospace" fill="#75685e">${label}</text></svg>`
}
colors.forEach((color, i) => writeFileSync(`public/assets/images/gato-${i + 1}.svg`, cat(color, `GATO ${i + 1} · FOTO TEMPORÁRIA`)))
writeFileSync('public/assets/memes/gato-ajuda.svg', cat(colors[0], 'MEME TEMPORÁRIO', true))

const rate = 16000
function wav(name, duration, sample) {
  const length = Math.floor(duration * rate)
  const data = Buffer.alloc(44 + length * 2)
  data.write('RIFF'); data.writeUInt32LE(data.length - 8, 4); data.write('WAVE', 8)
  data.write('fmt ', 12); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22); data.writeUInt32LE(rate, 24); data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(length * 2, 40)
  for (let i = 0; i < length; i++) data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample(i / rate))) * 16000), 44 + i * 2)
  writeFileSync(`public/assets/audio/${name}.wav`, data)
}
const sine = (frequency, time) => Math.sin(2 * Math.PI * frequency * time)
// Risada robótica original: vogal sintética pulsada, comprimida e quantizada.
// Placeholder explícito, não uma gravação humana nem um meme de terceiros.
wav('risada', 1.7, t => {
  const local = t % .23
  const envelope = Math.sin(Math.PI * Math.min(1, local / .16)) ** 2 * Math.max(0, 1 - t / 1.7)
  const vowel = sine(155 - t * 12, t) + .65 * sine(775, t) + .35 * sine(1240, t)
  return Math.round(Math.tanh(vowel * 4) * 12) / 12 * envelope * .7
})
wav('acerto', .7, t => .6 * sine([523.25, 659.25, 783.99][Math.min(2, Math.floor(t * 5))], t) * Math.min(1, t * 100) * Math.max(0, 1 - t / .7))
wav('vitoria', 3, t => {
  const sequence = [392, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5, 1046.5]
  return .4 * Math.tanh(2 * sine(sequence[Math.min(7, Math.floor(t * 4))], t)) * Math.min(1, (t % .25) * 100) * Math.max(0, 1 - t / 3)
})
// Distorção procedural, em volume moderado. Sem estrobo.
wav('vidro', 1.4, t => .35 * (sine(1897, t) + .4 * sine(3567, t)) * Math.exp(-6 * t) * Math.min(1, t * 150))
wav('revelacao', 18, t => .16 * (sine(65.4, t) + .4 * sine(69.3, t) + .25 * sine(130.8, t)) * Math.min(1, t) * Math.min(1, 18 - t))
