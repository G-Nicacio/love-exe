import { useState } from 'react'
import { imageAsset } from '../data/media'
export function Entry({ onStart }: { onStart: (name: string) => void }) {
  const [name, setName] = useState('')
  return <section className="entry">
    <h1 tabIndex={-1}>MOTIVOS PRA<br /><span>ME NAMORAR</span></h1>
    <div className="entry-images"><img className="entrance-from-left" src={imageAsset('apaixonado.jpg')} alt="Emoji apaixonado fazendo coração com as mãos" /><img className="entrance-spin-in" src={imageAsset('pfvr.jpg')} alt="Emoji implorando por uma chance" /></div>
    <form onSubmit={event => { event.preventDefault(); onStart(name.trim() || 'meu bem') }}>
      <label htmlFor="nickname">qual seu nome?</label><input id="nickname" value={name} maxLength={40} autoComplete="off" onChange={event => setName(event.target.value)} />
      <button className="button start-button" type="submit">CONHECER MEU AMOR VERDADEIRO</button>
    </form>
  </section>
}
