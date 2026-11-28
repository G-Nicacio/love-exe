export interface Puzzle {
  title: string
  label: string
  question: string
  expression?: string
  answers: string[]
  hints: [string, string, string]
  success: string
}

export const puzzles: Puzzle[] = [
  { title: 'Vamos discutir a relação.', label: 'MATEMÁTICA BÁSICA, EMOÇÕES AVANÇADAS', question: 'Encontre o valor de x. Ele está mais fácil de achar que a minha dignidade.', expression: '2x + 4 = 14', answers: ['5', 'cinco'], hints: ['COE VEI KKKKK essa saiu do fundamental. Isola a variável: começa tirando o 4.', 'O x não é seu ex pra você não conseguir largar KKKK. Subtrai 4: 2x = 10.', 'O GATO FEZ A CONTA POR VOCÊ. Divide 10 por 2. CINCO, criatura.'], success: 'Você resolveu o x sem mandar mensagem pro ex. Evolução.' },
  { title: 'O amor não tem limites.', label: 'MAS ESTA INTEGRAL TEM', question: 'Calcule a soma: a integral de 0 a 4 de 2t, mais a derivada de x² em x = 2.', expression: '∫₀⁴ 2t dt + (d/dx x²)|ₓ₌₂', answers: ['20', 'vinte'], hints: ['KKKKKK respira, universitário. Integra 2t primeiro; depois deriva x² e coloca x = 2.', 'O GATO JÁ PASSOU EM CÁLCULO. A integral dá 16. Derivada: 2x. Substitui x por 2.', 'NEM PRA SOMAR KKKK? A derivada vale 4. Faz 16 + 4. VINTE.'], success: '20! Você integrou a função e derivou um sorriso constrangido.' },
  { title: 'Uma mensagem misteriosa.', label: 'CRIPTOGRAFIA DE FLERTE', question: 'Decifre TZGL com Atbash. Use o alfabeto de 26 letras: A troca com Z, B com Y, e assim por diante.', expression: 'TZGL', answers: ['gato'], hints: ['KKKK tá lendo de frente por quê? Atbash espelha o alfabeto: A vira Z.', 'ATÉ O GATO ENTENDEU. ABC…XYZ vira ZYX…CBA. T troca com G.', 'VOU SOLETRAR PRA ESSA ANTENA: T → G, Z → A, G → T, L → O. GATO, criatura.'], success: 'GATO. Finalmente alguém reconheceu a verdadeira estrela deste site.' },
  { title: 'Amor em órbita.', label: 'ÚLTIMA MISSÃO', question: 'Quais répteis viajaram ao redor da Lua na missão soviética Zond 5, em 1968?', answers: ['tartarugas', 'tartaruga', 'duas tartarugas', 'quelonios', 'jabutis', 'jabuti', 'duas tartarugas russas', 'tartarugas russas'], hints: ['MEUS GATOS NÃO KKKK. Pensa num réptil com casco que anda devagar.', 'CASCO, HUMANO. Não é capacete espacial KKK. Répteis parecidos com jabutis.', 'O GATO VAI PEDIR TRANSFERÊNCIA. T-A-R-T-A-R-U-G-A-S. Agora digita.'], success: 'Tartarugas! Deram uma volta na Lua antes de eu conseguir um encontro.' },
]

export function normalizeAnswer(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '')
}

export function isCorrect(value: string, puzzle: Puzzle) {
  return puzzle.answers.some(answer => normalizeAnswer(answer) === normalizeAnswer(value))
}

export const wrongAnswers = ['O coração acelerou. O raciocínio ficou no ponto de ônibus.', 'Resposta rejeitada pelo conselho dos três gatos.', 'Quase! Mentira, não sei o quão perto foi. Mas tenta de novo.', 'Erro 404: acerto não encontrado. Sua dignidade continua em análise.']

