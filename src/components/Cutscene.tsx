import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cutscene } from '../data/cutscene'
import { releaseHasEnded } from '../audioTimeline'
import { glassShards } from '../glassGeometry'

type Stage = 'pause' | 'revelation' | 'gap' | 'release' | 'shatter'
interface Props {
  surface: ReactNode
  onDone: () => void; onExit: () => void; onShatter: () => void; onCrack: () => void
  narration: (release?: boolean) => void; startTension: () => void
  stopVoice: () => void; stopCracking: () => void
  voiceSnapshot: () => { time: number; ended: boolean; failed: boolean; playing: boolean } | null
}
// Desenho vetorial original do vidro: troncos e ramificações, revelados por traço.
const cracks = [
  'M520 310 450 250 420 160 350 120 290 0 M420 160 470 100 455 35 M350 120 250 145 180 70',
  'M520 310 590 230 610 130 730 65 780 0 M610 130 545 70 570 0 M730 65 830 90 900 40',
  'M520 310 650 295 735 220 850 240 1000 155 M735 220 750 150 845 130 M850 240 925 300 1000 275',
  'M520 310 650 390 760 375 840 440 1000 455 M760 375 810 320 900 340 M840 440 860 510 955 550',
  'M520 310 550 435 645 510 650 600 730 700 M645 510 730 515 785 590 M650 600 595 640 600 700',
  'M520 310 430 400 425 495 350 580 340 700 M425 495 490 540 470 625 M350 580 230 555 190 640',
  'M520 310 370 335 295 410 165 425 0 530 M295 410 275 505 185 540 M165 425 100 365 0 370',
  'M520 310 385 260 270 275 195 200 0 180 M270 275 200 330 95 295 M195 200 185 115 95 85',
]
export function Cutscene(props: Props) {
  const [frame, setFrame] = useState({ stage: 'pause' as Stage, broken: false, progress: 0 })
  const callbacks = useRef(props); callbacks.current = props
  useEffect(() => {
    let stage: Stage = 'pause'; let since = performance.now(); let crackSince = 0; let broken = false
    const breakGlass = () => { if (!broken) { broken = true; callbacks.current.onShatter() } }
    const enter = (next: Stage) => {
      stage = next; since = performance.now()
      if (next === 'revelation') {
        crackSince = since; callbacks.current.onCrack()
        callbacks.current.startTension(); callbacks.current.narration()
      }
      if (next === 'release') callbacks.current.narration(true)
      if (next === 'shatter') breakGlass()
    }
    const interval = window.setInterval(() => {
      const elapsed = (performance.now() - since) / 1000
      const voice = callbacks.current.voiceSnapshot()
      if (stage === 'pause' && elapsed >= cutscene.pause) enter('revelation')
      else if (stage === 'revelation' && (voice?.ended || elapsed > 9)) enter('gap')
      else if (stage === 'gap' && elapsed >= cutscene.gap) enter('release')
      else if (stage === 'release') {
        // A duração nominal não adianta a quebra se o áudio estiver carregando.
        if (releaseHasEnded(voice, elapsed)) enter('shatter')
      } else if (stage === 'shatter' && elapsed >= cutscene.tail) callbacks.current.onDone()
      setFrame({ stage, broken, progress: crackSince ? Math.min(1,(performance.now()-crackSince)/1000/cutscene.crackDuration) : 0 })
    }, 33)
    // A quebra dura mais que a animação: deixa esse som terminar na tela do SIM.
    return () => { window.clearInterval(interval); callbacks.current.stopVoice(); callbacks.current.stopCracking() }
  }, [])
  const caption = { pause: '', revelation: cutscene.captions[1].text, gap: '', release: cutscene.captions[3].text, shatter: '' }[frame.stage]
  return <section className={`glass-scene-overlay ${frame.broken ? 'glass-broken' : ''}`} aria-label="Vidro rachando sobre o pedido" >
    <svg className="crack-drawing" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
      {glassShards.map((shard,i) => <polygon key={i} points={shard.points} pathLength="1" className="glass-cell-crack" style={{strokeDashoffset:1-Math.max(0, Math.min(1,(frame.progress-shard.revealAt)/(1-shard.revealAt)))}} />)}
      {cracks.map((path,i) => <g key={path} style={{strokeDashoffset:1-Math.max(0,(frame.progress-i*.045)/(1-i*.045))}}><path d={path} pathLength="1" className="crack-shadow" /><path d={path} pathLength="1" className="crack-light" /></g>)}
    </svg>
    {frame.broken && <>
      <div className="glass-shards" aria-hidden="true" inert>{glassShards.map((shard,i) => <div key={i} className="glass-shard" style={{clipPath:shard.clipPath, WebkitClipPath:shard.clipPath, transformOrigin:`${shard.center.x/10}% ${shard.center.y/7}%`, '--drift':`${shard.drift}vw`, '--lift':`${shard.lift}vh`, '--turn':`${shard.turn}deg`, '--delay':`${shard.delay}s`, '--fall-time':`${shard.duration}s`, '--refract':`${shard.refract}px`} as React.CSSProperties}>
        <div className="glass-shard-surface">{props.surface}</div>
        <svg viewBox="0 0 1000 700" preserveAspectRatio="none"><polygon points={shard.points} /></svg>
      </div>)}</div>
      <div className="glass-impact-ring" aria-hidden="true" />
      <div className="glass-impact-flash" aria-hidden="true" />
    </>}
    <p className="glass-caption">{caption}</p>
  </section>
}

