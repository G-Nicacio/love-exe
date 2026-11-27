import { imageAsset } from '../data/media'
import { useRef, useState } from 'react'
import { isCorrect, puzzles, wrongAnswers } from '../data/puzzles'

export function Puzzles({ onDone, onCorrect, onHelp }: { onDone: () => void; onCorrect: () => void; onHelp: () => void }) {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [hint, setHint] = useState(0)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [solved, setSolved] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const puzzle = puzzles[index]
  function next() {
    if (index === puzzles.length - 1) { onDone(); return }
    setIndex(value => value + 1); setAnswer(''); setHint(0); setError(''); setSolved(false); setAttempts(0)
    requestAnimationFrame(() => heading.current?.focus())
  }
  return <section className="puzzles-section">
    <div className="section-meta"><span>LOVE.exe // ACESSO NEGADO</span><span>PROTOCOLO {index + 1}/4</span></div>
    <ol className="puzzle-steps" aria-label="Progresso dos desafios">{puzzles.map((item, i) => <li key={item.title} aria-current={index === i ? 'step' : undefined} className={i < index ? 'done' : i === index ? 'current' : ''}><span>{i < index ? '✓' : `0${i + 1}`}</span><span>{['Equação', 'Cálculo', 'Cifra', 'Espaço'][i]}</span></li>)}</ol>
    <div className="puzzle-layout"><div className="puzzle-card">
      <span className="eyebrow">{puzzle.label}</span><h1 ref={heading} tabIndex={-1}>{puzzle.title}</h1>
      <p>{puzzle.question}</p>{puzzle.expression && <div className="expression">{puzzle.expression}</div>}
      {solved ? <div className="success" role="status"><span>✓ RESPOSTA ACEITA PELO CONSELHO</span><p>{puzzle.success}</p><button autoFocus className="button primary" onClick={next}>{index === puzzles.length - 1 ? 'Voltar ao assunto principal' : 'Próximo desafio'}</button></div> : <form onSubmit={event => { event.preventDefault(); if (isCorrect(answer, puzzle)) { setSolved(true); setError(''); onCorrect() } else { setError(wrongAnswers[attempts % wrongAnswers.length]); setAttempts(value => value + 1) } }}>
        <label htmlFor="answer">Sua resposta</label><div className="answer-row"><input id="answer" value={answer} onChange={event => setAnswer(event.target.value)} aria-invalid={Boolean(error)} aria-describedby="answer-feedback" autoComplete="off" maxLength={120} required placeholder="Confie no seu potencial…" /><button className="button primary" type="submit">Validar</button></div>
        <p className="error" id="answer-feedback" role="status">{error}</p>
      </form>}
    </div><aside className="hint-card">{hint > 0 && <div key={`${index}-${hint}`} className="help-meme"><img src={imageAsset('gato rindo.jpg')} alt="Gato rindo e apontando para você" /><strong>KKKKKK OLHA ELE</strong></div>}<span className="eyebrow">ENTIDADE FELINA DETECTADA</span><h2>Travou, humano?</h2><p>KKKKKK e esse cérebro em modo avião?</p><button className="button secondary" disabled={hint === 3 || solved} onClick={() => { setHint(value => Math.min(3, value + 1)); onHelp() }}>{hint === 3 ? 'O gato já entregou tudo' : `Pedir ajuda (${hint}/3)`}</button><div aria-live="polite">{puzzle.hints.slice(0, hint).map((text, i) => <p className="hint" key={text}><b>Dica {i + 1}</b>{text}</p>)}</div></aside></div>
  </section>
}

