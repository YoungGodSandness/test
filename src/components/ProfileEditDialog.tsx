import { useState } from 'react'
import { AVATARS } from '../constants/avatars'
import { PrimaryButton } from './PrimaryButton'

interface ProfileEditDialogProps {
  initialName: string
  initialAvatar: string
  onClose: () => void
  onSave: (name: string, avatar: string) => void
}

export function ProfileEditDialog({
  initialName,
  initialAvatar,
  onClose,
  onSave,
}: ProfileEditDialogProps) {
  const [name, setName] = useState(initialName)
  const [avatar, setAvatar] = useState(initialAvatar)

  const randomize = () => {
    const randomAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)]
    setAvatar(randomAvatar)
  }

  const handleSave = () => {
    const normalizedName = name.trim()
    if (!normalizedName) {
      return
    }

    onSave(normalizedName, avatar)
  }

  return (
    <div className="profile-dialog-backdrop" role="presentation">
      <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-title">
        <header className="profile-header">
          <div>
            <h3 id="profile-title" className="profile-title">
              Edit Profile
            </h3>
            <p className="profile-subtitle">Change name and avatar for the next rounds.</p>
          </div>
          <button type="button" className="profile-close" aria-label="Close profile editor" onClick={onClose}>
            ✕
          </button>
        </header>

        <section className="profile-section">
          <p className="profile-label">Avatar</p>
          <div className="profile-avatar-row">
            <div className="profile-avatar-preview">{avatar}</div>
            <button type="button" className="btn-randomize profile-randomize" onClick={randomize}>
              🎲 Random
            </button>
          </div>
        </section>

        <div className="profile-avatar-grid" aria-label="Choose avatar">
          {AVATARS.map((item) => (
            <button
              key={item}
              type="button"
              className={`profile-avatar-option ${item === avatar ? 'active' : ''}`}
              aria-label={`Choose avatar ${item}`}
              onClick={() => setAvatar(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="profile-label" htmlFor="profile-name">
          Name
        </label>
        <input
          id="profile-name"
          className="gartic-input"
          placeholder="Your name..."
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={12}
        />

        <div className="profile-actions">
          <PrimaryButton type="button" variant="outline" onClick={onClose}>
            Cancel
          </PrimaryButton>
          <PrimaryButton type="button" disabled={!name.trim()} onClick={handleSave}>
            Save
          </PrimaryButton>
        </div>
      </section>
    </div>
  )
}
