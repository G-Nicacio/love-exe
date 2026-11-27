import { useEffect, useState } from 'react'
import { slides, slideEntrances } from '../data/slides'
import { cats } from '../data/media'
export function Slideshow({ onDone, onSilence }: { onDone: () => void; onSilence: (silent: boolean) => void }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const slide = slides[index]
  function next() {
    if (index === slides.length - 1) onDone()
    else { setIndex(value => value + 1); setElapsed(0) }
  }
  useEffect(() => { onSilence(Boolean(slide.silent) || paused) }, [slide.silent, paused, onSilence])
  useEffect(() => {
    if (paused) return
    let previous = performance.now()
    const interval = window.setInterval(() => {
      const now = performance.now(); const delta = now - previous; previous = now
      setElapsed(value => value + delta)
    }, 50)
    return () => window.clearInterval(interval)
  }, [paused, index])
  useEffect(() => {
    if (elapsed < slide.duration) return
    if (index === slides.length - 1) onDone()
    else { setIndex(value => value + 1); setElapsed(0) }
  }, [elapsed, index, slide.duration, onDone])
  return <section className={`slides-section ${paused ? 'is-paused' : ''}`}>
    <div key={index} className={`bad-slide slide-${index} ${slide.silent ? 'dramatic-slide' : ''}`}>
      <h1 tabIndex={-1}>{slide.title}{slide.red && <><br /><span>{slide.red}</span></>}</h1>
      {slide.lines && <div className="slide-lines">{slide.lines.map(line => <p key={line}>{line}</p>)}</div>}
      {slide.cats ? <div className="cat-line">{cats.map((cat, i) => <img key={cat.name} className={`entrance-${slideEntrances[index][i]}`} src={cat.image} alt={cat.name} />)}</div> : slide.images && <div className={`slide-art art-count-${slide.images.length}`}>{slide.images.map((src, i) => <img key={src} className={`entrance-${slideEntrances[index][i]}`} src={src} alt={`Ilustração de ${slide.title.toLowerCase()}, imagem ${i + 1}`} />)}{index === 3 && <pre className="code-joke">{'if (você) {\n  eu.ficoBobo()\n}'}</pre>}</div>}
      {slide.subtitle && <p className="slide-subtitle">{slide.subtitle}</p>}
    </div>
    <div className="slide-controls"><span>{index + 1}/{slides.length}</span><button className="text-button" onClick={() => setPaused(value => !value)}>{paused ? '▶ Continuar apresentação' : 'Ⅱ Pausar apresentação'}</button><button className="text-button" onClick={next}>Próximo slide</button></div>
  </section>
}
