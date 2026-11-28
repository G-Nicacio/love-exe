import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Entry } from './components/Entry'
import { Slideshow } from './components/Slideshow'
import { Proposal } from './components/Proposal'
import { Puzzles } from './components/Puzzles'
import { Cutscene } from './components/Cutscene'
import { Ending } from './components/Endings'
import { transition } from './machine'
import { useAudio } from './useAudio'

export default function App() {
  const [phase, send] = useReducer(transition, 'entry')
  const [name, setName] = useState('meu bem')
  const [musicAllowed, setMusicAllowed] = useState(true)
  const [glassBroken, setGlassBroken] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const main = useRef<HTMLElement>(null)
  const audio = useAudio()
  const startRef = useRef(audio.start)
  startRef.current = audio.start
  const silence = useCallback((silent: boolean) => { setMusicAllowed(!silent); if (silent) audio.stopMusic(); else startRef.current() }, [audio.stopMusic])
  const slidesDone = useCallback(() => send('SLIDES_DONE'), [])
  useEffect(() => {
    if (phase !== 'entry') return
    // Tenta autoplay sonoro; se houver bloqueio, a primeira interação libera a mesma faixa.
    const unlock = () => startRef.current()
    unlock()
    document.addEventListener('pointerdown', unlock)
    document.addEventListener('pointerup', unlock)
    document.addEventListener('keydown', unlock)
    return () => {
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('pointerup', unlock)
      document.removeEventListener('keydown', unlock)
    }
  }, [phase])
  useEffect(() => {
    main.current?.querySelector<HTMLElement>(phase === 'cutscene' ? '.glass-scene-controls button' : 'h1')?.focus()
    if (phase === 'entry') setGlassBroken(false)
    if (phase !== 'entry' && phase !== 'slides' && phase !== 'proposal') audio.stopMusic()
    if (phase !== 'cutscene') audio.stopVoice()
    if (phase !== 'cutscene') audio.stopCracking()
    if (phase !== 'cutscene' && phase !== 'lastChance') audio.stopTension()
    if (phase === 'entry' || phase === 'exit') audio.stopEffects()
  }, [phase, audio.stopMusic, audio.stopVoice, audio.stopTension, audio.stopEffects, audio.stopCracking])
  function yes() { audio.stopMusic(); audio.stopTension(); audio.stopEffects(); audio.effect('vitoria'); send('YES') }
  return <div className={`app phase-${phase} ${reduced ? 'reduced-motion' : ''}`}>
    <main ref={main}>
      {phase === 'entry' && <Entry onStart={value => { setName(value); audio.start(); send('START') }} />}
      {phase === 'slides' && <Slideshow onDone={slidesDone} onSilence={silence} />}
      {phase === 'proposal' && <Proposal name={name} onYes={yes} onNo={() => send('CHALLENGE')} />}
      {phase === 'puzzles' && <Puzzles onDone={() => send('SOLVED')} onCorrect={() => audio.effect('acerto')} onHelp={() => audio.effect('risada')} />}
      {(phase === 'finalProposal' || phase === 'cutscene' || phase === 'lastChance') && <div className="proposal-scene">
        <div inert={phase === 'cutscene'}><Proposal final name={name} hideNo={phase === 'lastChance' || glassBroken} disabled={phase === 'cutscene'} onYes={yes} onNo={() => { setGlassBroken(false); audio.stopMusic(); audio.effect('rachadura'); send('NO') }} /></div>
        {phase === 'cutscene' && <Cutscene surface={<Proposal final name={name} disabled onYes={() => {}} onNo={() => {}} />} onDone={() => send('SCENE_DONE')} onExit={() => send('EXIT')} onShatter={() => { setGlassBroken(true); audio.effect('vidro') }} narration={audio.narration} startTension={audio.startTension} stopVoice={audio.stopVoice} voiceSnapshot={audio.voiceSnapshot} />}
      </div>}
      {(phase === 'victory' || phase === 'exit') && <Ending name={name} victory={phase === 'victory'} reducedMotion={reduced} onRestart={() => send('RESTART')} />}
    </main>
    <details className="settings"><summary>⚙ som / efeitos</summary><div><button className="text-button" onClick={() => setReduced(value => !value)} aria-pressed={reduced}>{reduced ? 'Movimento reduzido' : 'Reduzir movimento'}</button><button className="sound-button" onClick={() => audio.setMuted(value => !value)} aria-label={audio.muted ? 'Ativar som' : 'Silenciar'} aria-pressed={audio.muted}>{audio.muted ? '🔇 Mudo' : '🔊 Silenciar'}</button><label>Volume das músicas<input aria-label="Volume das músicas" type="range" min="0" max="1" step="0.01" value={audio.volume} onChange={event => audio.setVolume(Number(event.target.value))} /></label><span role="status">Trilha: {({idle:'não iniciada',loading:'carregando',playing:audio.muted ? 'tocando, silenciada' : 'tocando',paused:'pausada',missing:'arquivo ausente ou inválido',blocked:'bloqueada pelo navegador'})[audio.musicStatus]}</span></div></details>
    {(phase === 'slides' || phase === 'proposal') && (audio.musicStatus === 'missing' || audio.musicStatus === 'blocked') && <p className="audio-error" role="status">{audio.musicStatus === 'missing' ? 'A trilha local não carregou.' : 'Áudio bloqueado pelo navegador.'} {((phase === 'slides' && musicAllowed) || phase === 'proposal') && <button className="text-button" onClick={audio.retry}>Tentar áudio</button>}</p>}
    {audio.audioError && <p className="effect-error" role="status">Um efeito não carregou. O texto continua funcionando.</p>}
  </div>
}
