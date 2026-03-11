import { useMemo } from 'react'
import { GameHeader } from '../components/GameHeader'
import { ScreenContainer } from '../components/ScreenContainer'
import { GuessHistory } from '../features/game/components/GuessHistory'
import type { GuessHistoryEntry } from '../types/game'

interface GuessingPageProps {
  currentGuess: number
  history: GuessHistoryEntry[]
  errorMessage: string | null
  cheatingCount: number
  profileName: string
  profileAvatar: string
  onOpenProfileEditor: () => void
  onHigher: () => void
  onLower: () => void
  onAcknowledgeCheating: () => void
}

export function GuessingPage({
  currentGuess,
  history,
  errorMessage,
  cheatingCount,
  profileName,
  profileAvatar,
  onOpenProfileEditor,
  onHigher,
  onLower,
  onAcknowledgeCheating,
}: GuessingPageProps) {
  const isCheatingDialogOpen = Boolean(errorMessage)
  const isThirdLieOrMore = cheatingCount >= 3
  const isSecondLieOrMore = cheatingCount >= 2
  const dialogTitle = isThirdLieOrMore
    ? 'HELL MODE: LIE DETECTED'
    : isSecondLieOrMore
      ? 'Stop Right There'
      : 'Cheating Detected'
  const dialogMessage = isThirdLieOrMore
    ? 'Third fake hint detected. Purple slime rage mode is active. No more tricks.'
    : isSecondLieOrMore
    ? 'Blocked mode is active. Too many fake hints. Stop doing that please and play fair.'
    : 'Oops! That hint conflicts with your previous hints. Be honest, the game is crying now.'
  const emojiLine = isThirdLieOrMore ? '😈 👿 🟣 🫠' : isSecondLieOrMore ? '😡 🛑 😡' : '😭 😢 💧'

  const stormPieces = useMemo(() => {
    const count = isThirdLieOrMore ? 42 : isSecondLieOrMore ? 34 : 26
    const palette = isThirdLieOrMore
      ? ['😈', '👿', '🟣', '🫠', '💜', '💀']
      : isSecondLieOrMore
        ? ['😡', '🛑', '💢', '😠']
        : ['😭', '😢', '💧', '🥺']

    return Array.from({ length: count }, (_, index) => {
      // Use non-linear spacing to prevent vertical columns
      const leftPos = (index * 127) % 100
      const driftSide = index % 2 === 0 ? 1 : -1

      return {
        id: index,
        emoji: palette[index % palette.length],
        style: {
          left: `${leftPos}%`,
          animationDelay: `${(index % 12) * 0.15}s`,
          animationDuration: `${2.2 + (index % 8) * 0.4}s`,
          fontSize: `${1.4 + (index % 5) * 0.3}rem`,
          transform: `translateX(${driftSide * (index % 5)}vw)`,
        },
      }
    })
  }, [isSecondLieOrMore, isThirdLieOrMore])

  return (
    <ScreenContainer
      className="comic-theme guessing-layout"
      outside={
        isCheatingDialogOpen ? (
          <div
            className={`dialog-backdrop-fullscreen ${
              isThirdLieOrMore
                ? 'dialog-backdrop-hell'
                : isSecondLieOrMore
                  ? 'dialog-backdrop-blocked'
                  : 'dialog-backdrop-sad'
            }`}
            role="presentation"
          >
            <div className="emoji-storm" aria-hidden="true">
              {stormPieces.map((piece) => (
                <span key={piece.id} className="emoji-storm-piece" style={piece.style}>
                  {piece.emoji}
                </span>
              ))}
            </div>
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="cheating-title"
              aria-describedby="cheating-message"
              className={`dialog-content-fullscreen ${
                isThirdLieOrMore ? 'dialog-theme-hell' : isSecondLieOrMore ? 'dialog-theme-blocked' : ''
              }`}
            >
              <h3 id="cheating-title" className="dialog-title-huge">
                {dialogTitle}
              </h3>
              <p
                className={`dialog-emoji-huge ${
                  isThirdLieOrMore ? 'dialog-emoji-hell' : isSecondLieOrMore ? 'dialog-emoji-chaos' : ''
                }`}
                aria-hidden="true"
              >
                {emojiLine}
              </p>
              <p id="cheating-message" className="dialog-message-huge">
                {dialogMessage}
              </p>
              <button className="fun-btn modal-btn-huge" type="button" onClick={onAcknowledgeCheating}>
                {isThirdLieOrMore ? 'OKAY, I SURRENDER 😬' : 'OKAY, I WILL PLAY FAIR ✌️'}
              </button>
            </section>
          </div>
        ) : null
      }
    >
      <button type="button" className="profile-chip" onClick={onOpenProfileEditor}>
        <span>{profileAvatar}</span>
        <strong>{profileName}</strong>
      </button>
      <GameHeader title="Hmm..." subtitle="I'm trying to read your mind!" />

      <div className="thought-bubble">
        <div key={currentGuess} className="guess-number-big guess-value-enter" aria-live="polite">
          {currentGuess}
        </div>
        <div className="bubble-tail" aria-hidden="true" />
      </div>

      <p className="instruction-text">My guess is...</p>

      <div className="button-grid-fun">
        <button className="fun-btn lower" type="button" onClick={onLower} disabled={isCheatingDialogOpen}>
          <span>Lower</span>
          <small>⬇️</small>
        </button>
        <button className="fun-btn higher" type="button" onClick={onHigher} disabled={isCheatingDialogOpen}>
          <span>Higher</span>
          <small>⬆️</small>
        </button>
      </div>

      <div className="history-section-fun">
        <GuessHistory items={history} />
      </div>
    </ScreenContainer>
  )
}
