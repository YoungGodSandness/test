import type { GuessHistoryEntry } from '../../../types/game'

interface GuessHistoryProps {
  items: GuessHistoryEntry[]
}

export function GuessHistory({ items }: GuessHistoryProps) {
  return (
    <section className="history-section" aria-label="Guess history">
      <h3 className="history-title">Guess History</h3>
      <ol className="history-list">
        {items.map((entry) => (
          <li key={`${entry.round}-${entry.value}`} className="history-item">
            <span className="history-round">#{entry.round}</span>
            <span className="history-text">Opponent&apos;s Guess: {entry.value}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
