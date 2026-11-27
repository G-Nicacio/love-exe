import { useState } from 'react'

const refusals = [
  ['Tem certeza, certeza?', 'O departamento de romance pede uma segunda análise.', 'Tenho certeza'],
  ['E se eu fizer um café?', 'A proposta agora inclui café e memes de qualidade variável.', 'Nem com café'],
  ['Os gatos estão olhando.', 'Três pares de olhos. Uma decisão muito difícil.', 'Vou resistir'],
  ['Tá. Vamos à prova de compatibilidade.', 'Quatro desafios. Se der tudo errado, pelo menos você estudou.', 'Aceitar os desafios'],
]

export function Proposal({ name, final = false, hideNo = false, disabled = false, onYes, onNo }: { name: string; final?: boolean; hideNo?: boolean; disabled?: boolean; onYes: () => void; onNo: () => void }) {
  const [refusal, setRefusal] = useState(-1)
  const confirmation = refusals[refusal]
  function refuse() {
    if (final || refusal === refusals.length - 1) onNo()
    else setRefusal(value => value + 1)
  }
  return <section className="center-stage proposal">
    <span className="eyebrow">{final ? 'VOCÊ SOBREVIVEU À BANCA EXAMINADORA' : 'O MOMENTO QUE O RH TEMIA'}</span>
    <div className="proposal-heart" aria-hidden="true">♥</div>
    <p className="salutation">{name}, chegou a hora.</p>
    <h1 tabIndex={-1}>{confirmation ? confirmation[0] : <>Você aceita ser o<br /><em>Six do meu Seven?</em></>}</h1>
    <p aria-live="polite">{confirmation ? confirmation[1] : 'Benefícios: carinho, referências duvidosas e três enteados felinos.'}</p>
    <div className={`choice-buttons ${refusal % 2 === 0 ? 'swapped' : ''}`}>
      <button className="button yes-button" disabled={disabled} onClick={onYes}>SIM <span aria-hidden="true">♥</span></button>
      {!hideNo && <button className="no-button" disabled={disabled} onClick={refuse}>{confirmation ? confirmation[2] : 'NÃO'}</button>}
    </div>
  </section>
}
