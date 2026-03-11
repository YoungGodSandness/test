export type GamePhase = 'input' | 'guessing' | 'result'

export type HintDirection = 'higher' | 'lower'

export interface GuessHistoryEntry {
  round: number
  value: number
}

export interface GameState {
  phase: GamePhase
  targetNumber: number | null
  minBound: number
  maxBound: number
  currentGuess: number | null
  rounds: number
  history: GuessHistoryEntry[]
  minNumber: number
  maxNumber: number
  errorMessage: string | null
  cheatingCount: number
}
