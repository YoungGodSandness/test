import { useState } from 'react'
import { PrimaryButton } from '../components/PrimaryButton'
import { AVATARS } from '../constants/avatars'
import { ScreenContainer } from '../components/ScreenContainer'

interface LandingPageProps {
  onStart: (name: string, avatar: string) => void
}

export function LandingPage({ onStart }: LandingPageProps) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])

  const generateRandom = () => {
    const randomEmoji = AVATARS[Math.floor(Math.random() * AVATARS.length)]
    setAvatar(randomEmoji)
  }

  return (
    <ScreenContainer className="comic-theme">
      <div className="profile-setup-card">
        <h1 className="landing-title">Guess My Number</h1>
        <p className="landing-subtitle">Choose your vibe before the game starts.</p>

        <div className="avatar-section">
          <div className="avatar-display" aria-hidden="true">
            {avatar}
          </div>
          <button type="button" className="btn-randomize" onClick={generateRandom}>
            🎲
          </button>
        </div>

        <div className="landing-avatar-grid" aria-label="Choose avatar">
          {AVATARS.map((item) => (
            <button
              key={item}
              type="button"
              className={`landing-avatar-option ${item === avatar ? 'active' : ''}`}
              aria-label={`Choose avatar ${item}`}
              onClick={() => setAvatar(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          className="gartic-input"
          placeholder="Your name..."
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={12}
        />

        <div className="landing-play-wrap">
          <PrimaryButton className="landing-play-btn" disabled={!name.trim()} onClick={() => onStart(name.trim(), avatar)}>
            PLAY!
          </PrimaryButton>
        </div>
      </div>
    </ScreenContainer>
  )
}
