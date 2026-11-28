import { useState } from 'react'
import { refusalConfirmations } from '../data/proposal'

export function Proposal({ name, final = false, hideNo = false, disabled = false, onYes, onNo }: { name: string; final?: boolean; hideNo?: boolean; disabled?: boolean; onYes: () => void; onNo: () => void }) {
  const [refusal, setRefusal] = useState(-1)
  const confirmation = refusalConfirmations[refusal]
  function refuse() {
    if (final || refusal === refusalConfirmations.length - 1) onNo()
    else setRefusal(value => value + 1)
  }
  return <section className={`center-stage proposal ${confirmation ? 'confirmation' : ''}`}>
    <span className="eyebrow">{final ? 'VOCÊ SOBREVIVEU À BANCA EXAMINADORA' : 'O MOMENTO QUE O RH TEMIA'}</span>
    <div className="proposal-heart" aria-hidden="true">♥</div>
    <p className="salutation">{name}, chegou a hora.</p>
    <h1 tabIndex={-1}>{confirmation ? confirmation.question : <>voce aceita ser o<br /><em>six do meu seven?</em></>}</h1>
    <p aria-live="polite">{final && hideNo ? 'Tudo fazia parte do meu plano. Você nunca teve escolha.' : confirmation ? confirmation.message : 'Benefícios: carinho, referências duvidosas e três enteados'}</p>
    <div className={`choice-buttons ${refusal % 2 === 0 ? 'swapped' : ''}`}>
      <button className="button yes-button" disabled={disabled} onClick={onYes}>{confirmation ? confirmation.acceptLabel : <>SIM <span aria-hidden="true">♥</span></>}</button>
      {!hideNo && <button className="no-button" disabled={disabled} onClick={refuse}>{confirmation ? confirmation.refuseLabel : 'nao grrr >:('}</button>}
    </div>
  </section>
}
