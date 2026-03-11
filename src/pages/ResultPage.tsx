import { useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { toPng } from 'html-to-image'
import { GameHeader } from '../components/GameHeader'
import { Confetti } from '../components/Confetti'
import { PrimaryButton } from '../components/PrimaryButton'
import { ScreenContainer } from '../components/ScreenContainer'

interface ResultPageProps {
  rounds: number
  targetNumber: number
  name: string
  avatar: string
  onOpenProfileEditor: () => void
  onRestart: () => void
}

export function ResultPage({
  rounds,
  targetNumber,
  name,
  avatar,
  onOpenProfileEditor,
  onRestart,
}: ResultPageProps) {
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)
  const [loadedAvatar, setLoadedAvatar] = useState<string | null>(null)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const isAvatarLoaded = loadedAvatar === avatar
  const resultCardRef = useRef<HTMLDivElement>(null)

  const [theme] = useState(() => {
    const themes = [
      { from: '#45c7e2', mid: '#5fd3c7', to: '#7b72f2', glow: 'rgba(255,255,255,0.24)' },
      { from: '#ff8a65', mid: '#ffca64', to: '#ff6fae', glow: 'rgba(255,255,255,0.22)' },
      { from: '#5ec6a8', mid: '#8ad85e', to: '#4f8dff', glow: 'rgba(255,255,255,0.2)' },
      { from: '#7b8cff', mid: '#8f6dff', to: '#d764e8', glow: 'rgba(255,255,255,0.26)' },
      { from: '#49d2c8', mid: '#66c3ff', to: '#5d7cff', glow: 'rgba(255,255,255,0.2)' },
      { from: '#ff7eb3', mid: '#ff758c', to: '#ff7eb3', glow: 'rgba(255,255,255,0.3)' },
      { from: '#84fab0', mid: '#8fd3f4', to: '#84fab0', glow: 'rgba(255,255,255,0.3)' },
      { from: '#fccb90', mid: '#d57eeb', to: '#fccb90', glow: 'rgba(255,255,255,0.3)' },
      { from: '#a18cd1', mid: '#fbc2eb', to: '#a18cd1', glow: 'rgba(255,255,255,0.25)' },
      { from: '#fa709a', mid: '#fee140', to: '#fa709a', glow: 'rgba(255,255,255,0.35)' },
      { from: '#30cfd0', mid: '#330867', to: '#30cfd0', glow: 'rgba(255,255,255,0.2)' },
      { from: '#6a11cb', mid: '#2575fc', to: '#6a11cb', glow: 'rgba(255,255,255,0.2)' },
    ]
    return themes[Math.floor(Math.random() * themes.length)]
  })
  const avatarImageUrl = useMemo(() => {
    const codePoints = Array.from(avatar)
      .map((char) => char.codePointAt(0)?.toString(16))
      .filter(Boolean)
      .join('-')

    return `https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/${codePoints}.svg`
  }, [avatar])

  const dataUrlToBlob = (dataUrl: string): Blob => {
    const [meta, content] = dataUrl.split(',')
    const mime = meta.match(/data:(.*?);base64/)?.[1] ?? 'image/png'
    const binary = atob(content)
    const bytes = new Uint8Array(binary.length)
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index)
    }
    return new Blob([bytes], { type: mime })
  }

  const handleShareImage = async () => {
    if (!resultCardRef.current || isGeneratingImage) {
      return
    }

    setIsGeneratingImage(true)
    setShareFeedback(null)

    try {
      const dataUrl = await toPng(resultCardRef.current, {
        cacheBust: true,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      })
      const blob = dataUrlToBlob(dataUrl)
      const hasFileShare = typeof navigator.canShare === 'function' && typeof File !== 'undefined'

      if (hasFileShare) {
        const file = new File([blob], 'result.png', { type: 'image/png' })
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'My Guess My Number result!',
          })
          setShareFeedback('Shared successfully!')
          setIsGeneratingImage(false)
          return
        }
      }

      if (typeof navigator.share === 'function') {
        await navigator.share({
          title: 'My Guess My Number result!',
          text: `${name} finished in ${rounds} rounds.`,
        })
        setShareFeedback('Shared successfully!')
      } else {
        const link = document.createElement('a')
        link.download = 'my-score.png'
        link.href = dataUrl
        link.click()
        setShareFeedback('Image downloaded.')
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        setShareFeedback('Share cancelled.')
      } else {
        console.error('Failed to generate result image', error)
        setShareFeedback('Could not generate image.')
      }
    } finally {
      setIsGeneratingImage(false)
    }
  }

  return (
    <ScreenContainer className="comic-theme" outside={<Confetti />}>
      <button type="button" className="profile-chip" onClick={onOpenProfileEditor}>
        <span>{avatar}</span>
        <strong>{name}</strong>
      </button>
      <GameHeader title="Game Over" subtitle="You cracked it!" />

      <div
        ref={resultCardRef}
        className="share-card-canvas"
        style={
          {
            '--card-from': theme.from,
            '--card-mid': theme.mid,
            '--card-to': theme.to,
            '--card-glow': theme.glow,
          } as CSSProperties
        }
      >
        <div className={`canvas-avatar ${!isAvatarLoaded ? 'is-loading' : ''}`}>
          {!isAvatarLoaded && <div className="avatar-loader" />}
          <img
            className={`canvas-avatar-img ${isAvatarLoaded ? 'is-visible' : ''}`}
            src={avatarImageUrl}
            alt={avatar}
            onLoad={() => setLoadedAvatar(avatar)}
          />
        </div>
        <h2 className="canvas-name">{name}</h2>
        <div className="canvas-score">
          <span className="count">{rounds}</span>
          <span className="label">ROUNDS</span>
        </div>
        <p className="canvas-meta">Your secret number was {targetNumber}. Attempts: {rounds}.</p>
        <p className="canvas-footer">Play Guess My Number!</p>
      </div>

      <div className="button-stack">
        <PrimaryButton type="button" onClick={handleShareImage} disabled={isGeneratingImage}>
          {isGeneratingImage ? 'Processing... ⏳' : 'Share Card 📸'}
        </PrimaryButton>
        <PrimaryButton type="button" variant="outline" onClick={onRestart} disabled={isGeneratingImage}>
          Play Again
        </PrimaryButton>
      </div>
      {shareFeedback ? <p className="feedback-text hint-text">{shareFeedback}</p> : null}
    </ScreenContainer>
  )
}
