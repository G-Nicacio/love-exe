import { cats, media } from '../data/media'

export function Ending({ name, victory, reducedMotion, onRestart }: { name: string; victory: boolean; reducedMotion: boolean; onRestart: () => void }) {
  return <section className={`center-stage ending ${victory ? 'victory' : ''}`}>
    {victory ? <>
      <h1 tabIndex={-1}>EBAAAAA!!!<br /><em>YIPPI YIPPI!!!</em></h1>
      <img className="victory-kittens" src={reducedMotion ? cats[2].image : media.victoryGif} alt={reducedMotion ? 'Afrodite comemorando sem movimento' : 'Gatinhos pulando de felicidade'} />
      <p>{name}, deu match rs manda mensagem bb</p>
      <a className="instagram-link" href="https://www.instagram.com/gu_nicacio/" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram de @gu_nicacio em nova aba">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        <span>@gu_nicacio</span>
      </a>
    </> : <>
      <div className="ending-icon" aria-hidden="true">🐈</div><h1 tabIndex={-1}>Tudo bem.<br /><em>Sem ressentimentos.</em></h1>
      <p>Obrigado por participar. Os gatos respeitam sua decisão (com certo julgamento).</p>
    </>}
    <button className="button secondary" onClick={onRestart}>ME CONHEÇA DE NOVO</button>
  </section>
}
