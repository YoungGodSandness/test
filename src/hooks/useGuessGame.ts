import { useCallback, useMemo, useReducer } from 'react'
import type { GameState, HintDirection } from '../types/game'
import { MAX_NUMBER, MIN_NUMBER } from '../utils/numberValidation'

interface StartGameAction {
  type: 'START_GAME'
  payload: { targetNumber: number }
}

interface ApplyHintAction {
  type: 'APPLY_HINT'
  payload: { direction: HintDirection }
}

interface ClearErrorAction {
  type: 'CLEAR_ERROR'
}

interface ResetGameAction {
  type: 'RESET_GAME'
}

type GameAction =
  | StartGameAction
  | ApplyHintAction
  | ClearErrorAction
  | ResetGameAction

const initialState: GameState = {
  phase: 'input',
  targetNumber: null,
  minBound: MIN_NUMBER,
  maxBound: MAX_NUMBER,
  currentGuess: null,
  rounds: 0,
  history: [],
  minNumber: MIN_NUMBER,
  maxNumber: MAX_NUMBER,
  errorMessage: null,
  cheatingCount: 0,
}

function midpoint(min: number, max: number): number {
  return Math.floor((min + max) / 2)
}

function randomGuessExcluding(min: number, max: number, excluded: number): number {
  const total = max - min + 1
  if (total <= 1) {
    return min
  }

  const excludedOffset = excluded - min
  const randomOffset = Math.floor(Math.random() * (total - 1))
  const mappedOffset = randomOffset >= excludedOffset ? randomOffset + 1 : randomOffset
  return min + mappedOffset
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const firstGuess = randomGuessExcluding(
        state.minNumber,
        state.maxNumber,
        action.payload.targetNumber,
      )
      const solved = firstGuess === action.payload.targetNumber

      return {
        ...state,
        phase: solved ? 'result' : 'guessing',
        targetNumber: action.payload.targetNumber,
        minBound: state.minNumber,
        maxBound: state.maxNumber,
        currentGuess: firstGuess,
        rounds: 1,
        history: [{ round: 1, value: firstGuess }],
        errorMessage: null,
        cheatingCount: 0,
      }
    }

    case 'APPLY_HINT': {
      if (state.currentGuess === null || state.targetNumber === null) {
        return state
      }

      const liesAboutTarget =
        (action.payload.direction === 'higher' && state.targetNumber <= state.currentGuess) ||
        (action.payload.direction === 'lower' && state.targetNumber >= state.currentGuess)

      if (liesAboutTarget) {
        return {
          ...state,
          errorMessage: 'That is not true for your chosen number. Please play fair.',
          cheatingCount: state.cheatingCount + 1,
        }
      }

      const contradictionHigher =
        action.payload.direction === 'higher' && state.currentGuess >= state.maxBound
      const contradictionLower =
        action.payload.direction === 'lower' && state.currentGuess <= state.minBound

      if (contradictionHigher || contradictionLower) {
        // Contradiction against current possible range => inconsistent hint.
        return {
          ...state,
          errorMessage: 'That hint is inconsistent with previous hints.',
          cheatingCount: state.cheatingCount + 1,
        }
      }

      const nextMin =
        action.payload.direction === 'higher' ? state.currentGuess + 1 : state.minBound
      const nextMax = action.payload.direction === 'lower' ? state.currentGuess - 1 : state.maxBound

      if (nextMin > nextMax) {
        return {
          ...state,
          errorMessage: 'That hint is inconsistent with previous hints.',
          cheatingCount: state.cheatingCount + 1,
        }
      }

      const nextGuess = midpoint(nextMin, nextMax)
      const nextRound = state.rounds + 1
      const solved = nextGuess === state.targetNumber

      return {
        ...state,
        phase: solved ? 'result' : 'guessing',
        minBound: nextMin,
        maxBound: nextMax,
        currentGuess: nextGuess,
        rounds: nextRound,
        history: [{ round: nextRound, value: nextGuess }, ...state.history],
        errorMessage: null,
      }
    }

    case 'CLEAR_ERROR': {
      return {
        ...state,
        errorMessage: null,
      }
    }

    case 'RESET_GAME': {
      return initialState
    }

    default: {
      return state
    }
  }
}

export function useGuessGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  const startGame = useCallback((targetNumber: number) => {
    dispatch({ type: 'START_GAME', payload: { targetNumber } })
  }, [])

  const applyHint = useCallback(
    (direction: HintDirection) => {
      if (state.currentGuess === null) {
        return
      }

      dispatch({ type: 'APPLY_HINT', payload: { direction } })
    },
    [state.currentGuess],
  )

  const guessActions = useMemo(
    () => ({
      higher: () => applyHint('higher'),
      lower: () => applyHint('lower'),
    }),
    [applyHint],
  )

  const restartGame = useCallback(() => {
    dispatch({ type: 'RESET_GAME' })
  }, [])

  const acknowledgeError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  return {
    state,
    startGame,
    guessActions,
    restartGame,
    acknowledgeError,
  }
}
