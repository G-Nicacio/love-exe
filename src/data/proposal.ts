export interface RefusalConfirmation {
  question: string
  message: string
  acceptLabel: string
  refuseLabel: string
}

// accept sempre aceita o romance; refuse confirma a recusa ou abre os desafios.
export const refusalConfirmations: RefusalConfirmation[] = [
  {
    question: 'tem certeza?',
    message: 'olha bem pra essa carinha antes de confirmar...',
    acceptLabel: 'MUDEI DE IDEIA <3',
    refuseLabel: 'sim, tenho certeza que não',
  },
  {
    question: 'nem se eu fizer café?',
    message: 'cafezinho e fofoca inclusos na proposta',
    acceptLabel: 'AI SIM <3',
    refuseLabel: 'nem isso',
  },
  {
    question: 'e se os gatos pedirem por mim?',
    message: 'três miaus e uma última tentativa de negociação',
    acceptLabel: 'PELOS GATOS, SIM <3',
    refuseLabel: 'nem por eles, sou canalha',
  },
  {
    question: 'então bora pros desafios?',
    message: 'vamo ver se tu tem essa pika toda',
    acceptLabel: 'QUERO VOCÊ <3',
    refuseLabel: 'bora, manda',
  },
]
