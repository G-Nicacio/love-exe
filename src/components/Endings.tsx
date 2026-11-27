import { cats, media } from '../data/media'

export function Ending({ name, victory, reducedMotion, onRestart }: { name: string; victory: boolean; reducedMotion: boolean; onRestart: () => void }) {
  return <section className={`center-stage ending ${victory ? 'victory' : ''}`}>
    {victory ? <>
      <h1 tabIndex={-1}>EBAAAAA!!!<br /><em>YIPPI YIPPI!!!</em></h1>
      <img className="victory-kittens" src={reducedMotion ? cats[2].image : media.victoryGif} alt={reducedMotion ? 'Afrodite comemorando sem movimento' : 'Gatinhos pulando de felicidade'} />
      <p>{name}, deu match rs manda mensagem bb</p>
    </> : <>
      <div className="ending-icon" aria-hidden="true">🐈</div><h1 tabIndex={-1}>Tudo bem.<br /><em>Sem ressentimentos.</em></h1>
      <p>Obrigado por participar. Os gatos respeitam sua decisão (com certo julgamento).</p>
    </>}
    <button className="button secondary" onClick={onRestart}>ME CONHEÇA DE NOVO</button>
  </section>
}
