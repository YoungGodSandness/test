import { useState } from 'react'
import { GameHeader } from '../components/GameHeader'
import { PrimaryButton } from '../components/PrimaryButton'
import { ScreenContainer } from '../components/ScreenContainer'
import { validateNumberInput } from '../utils/numberValidation'

interface NumberInputPageProps {
  min: number
  max: number
  profileName: string
  profileAvatar: string
  onOpenProfileEditor: () => void
  onConfirm: (value: number) => void
}

export function NumberInputPage({
  min,
  max,
  profileName,
  profileAvatar,
  onOpenProfileEditor,
  onConfirm,
}: NumberInputPageProps) {
  const [value, setValue] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleConfirm = () => {
    const validationError = validateNumberInput(value, min, max)

    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    const numberValue = Number(value.trim())
    setErrorMessage(null)
    const activeElement = document.activeElement as HTMLElement | null
    activeElement?.blur()
    onConfirm(numberValue)
  }

  const handleConfirmPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    // Prevent the input from blurring and moving the button before click fires
    e.preventDefault()
    handleConfirm()
  }

  const handleReset = () => {
    setValue('')
    setErrorMessage(null)
  }

  return (
    <ScreenContainer
      className="comic-theme"
      badge={
        <div className="character-badge" aria-hidden="true">
          ✏️
        </div>
      }
    >
      <button type="button" className="profile-chip" onClick={onOpenProfileEditor}>
        <span>{profileAvatar}</span>
        <strong>{profileName}</strong>
      </button>
      <GameHeader title="Guess My Number!" subtitle="Pick a sneaky number..." />

      <div className="input-card">
        <label className="input-label-fun" htmlFor="secret-number">
          Your secret number:
        </label>
        <input
          id="secret-number"
          className="number-input-fun"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="done"
          pattern="[0-9]*"
          maxLength={4}
          value={value}
          onChange={(event) => setValue(event.target.value.replace(/\D/g, ''))}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? 'input-error' : undefined}
          placeholder="???"
        />
      </div>

      <div className="feedback-container">
        {errorMessage ? (
          <p id="input-error" role="alert" className="bubble-text error">
            {errorMessage} 🤫
          </p>
        ) : (
          <p className="bubble-text">Choose a number from {min} to {max}!</p>
        )}
      </div>

      <div className="button-row-fun">
        <PrimaryButton type="button" className="btn-confirm" onPointerDown={handleConfirmPointerDown}>
          LET'S GO! 🚀
        </PrimaryButton>
        <PrimaryButton type="button" variant="outline" className="btn-reset" onClick={handleReset}>
          Reset
        </PrimaryButton>
      </div>
    </ScreenContainer>
  )
}

