import { imageAsset } from './media'
export type Entrance = 'from-left' | 'from-right' | 'spin-in' | 'fly-in' | 'bounce-in' | 'drop-in' | 'zoom-in'
// Uma entrada por imagem, na mesma ordem de images. O slide sério fica imóvel.
export const slideEntrances: Entrance[][] = [
  ['from-left', 'spin-in', 'drop-in'],
  ['from-right', 'bounce-in', 'fly-in'],
  ['from-left', 'from-right', 'zoom-in'],
  ['drop-in', 'fly-in'],
  ['from-left', 'spin-in', 'from-right'],
  ['spin-in'],
  ['fly-in', 'spin-in', 'bounce-in', 'from-right'],
  ['from-left', 'drop-in'],
  ['zoom-in', 'fly-in'],
  [],
  ['from-left', 'drop-in', 'from-right'],
  ['spin-in', 'fly-in', 'bounce-in'],
]
export interface Slide {
  title: string
  red?: string
  subtitle?: string
  lines?: string[]
  duration: number
  images?: string[]
  silent?: boolean
  cats?: boolean
}
export const slides: Slide[] = [
  { title: 'MOTIVOS PRA', red: 'ME NAMORAR', duration: 5000, images: ['apaixonado.jpg', 'beijado.png', 'coracao.jpg'] },
  { title: 'EU SOU MUITO', red: 'LEGAL!!!!!', subtitle: 'fonte: eu mesmo', duration: 5000, images: ['eu.jpg', 'joia.jpg', 'apontando pra camera.jpg'] },
  { title: 'TENHO', red: '40 DE BRAÇO 💪', duration: 5000, images: ['se liga nos braco.jpg', 'mostrar o braco com essas orelhinhas kawai dao um charme.jpg', 'TAPORRA.jpg'] },
  { title: 'SOU GAROTO DE', red: 'PROGRAMA', subtitle: 'você está literalmente usando um exemplo agora', duration: 5000, images: ['programer.jpg', 'menino hacker homem.jpg'] },
  { title: 'SEI', red: 'COZINHAR', subtitle: '(comida pode nao ficar boa mas fogo na casa eu nunca coloquei)', duration: 6000, images: ['chef de cozinha.jpg', 'eu cozinhando.jpg', 'chef jacquin.png'] },
  { title: 'FALO', red: 'SEIS (6) IDIOMAS', lines: ['portugues (br e pt) e ingles: fluente', 'espanhol: avançado (fluente em portunhol)', 'frances e italiano: duolingo', 'japones: anime'], subtitle: 'bonjour bankai arrivederci ulala mamma mia', duration: 7000, images: ['todas as lingas.jpg'] },
  { title: 'SOU NERD E', red: 'MESTRO RPG', subtitle: 'crio mundos inteiros e problemas para meus amigos serem traumatizados brutalmente', duration: 6000, images: ['MAGO FODA.jpg', 'd20.png', 'LITERALMENTE EU.jpg', 'maguinho.jpg'] },
  { title: 'SOU DIAMANTE NO VALORANT', red: 'E ASPIRANTE A DUBLADOR', duration: 6000, images: ['eu sou diamante eu sou eu sou.png', 'dublado.jpg'] },
  { title: 'SOU UM OTIMO', red: 'PRETENDENTE', lines: ['carinhoso, leal, engracado, cheio de assunto'], subtitle: 'contras: todos os assuntos vao ao infinito e alem', duration: 5000, images: ['casal muac.jpg', 'coracao.jpg'] },
  { title: 'SOU PAI SOLTEIRO DE 3.', duration: 4000, silent: true },
  { title: 'FOTO DOS MELIANTES', duration: 7000, cats: true },
  { title: 'OBRIGADO PELA', red: 'ATENÇÃO', duration: 5000, images: ['bejando.png', 'apontando pra algo achando foda.jpg', 'pfvr.jpg'] },
].map(slide => ({ ...slide, images: slide.images?.map(imageAsset) }))
