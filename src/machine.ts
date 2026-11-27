export type Phase = 'entry' | 'slides' | 'proposal' | 'puzzles' | 'finalProposal' | 'cutscene' | 'lastChance' | 'victory' | 'exit'
export type Event = 'START' | 'SLIDES_DONE' | 'YES' | 'CHALLENGE' | 'SOLVED' | 'NO' | 'SCENE_DONE' | 'EXIT' | 'RESTART'

const transitions: Partial<Record<Phase, Partial<Record<Event, Phase>>>> = {
  entry: { START: 'slides' }, slides: { SLIDES_DONE: 'proposal' },
  proposal: { YES: 'victory', CHALLENGE: 'puzzles' }, puzzles: { SOLVED: 'finalProposal' },
  finalProposal: { YES: 'victory', NO: 'cutscene' },
  cutscene: { SCENE_DONE: 'lastChance', EXIT: 'exit' },
  lastChance: { YES: 'victory', EXIT: 'exit' },
  victory: { RESTART: 'entry' }, exit: { RESTART: 'entry' },
}
export function transition(phase: Phase, event: Event): Phase {
  return transitions[phase]?.[event] ?? phase
}
