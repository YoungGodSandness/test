import { useEffect, useMemo } from 'react'
import type { CSSProperties } from 'react'
import { ScreenContainer } from '../components/ScreenContainer'

interface IntroPageProps {
  avatar: string
  onDone: () => void
}

const INTRO_DURATION_MS = 1850
const EMOJI_COUNT = 38
const INTRO_ANIMATIONS = ['intro-emoji-fall', 'intro-emoji-zigzag', 'intro-emoji-spiral'] as const

interface IntroPieceStyle extends CSSProperties {
  '--drift-x'?: string
  '--spin-deg'?: string
  '--end-scale'?: string
}

export function IntroPage({ avatar, onDone }: IntroPageProps) {
  useEffect(() => {
    const timerId = window.setTimeout(onDone, INTRO_DURATION_MS)
    return () => window.clearTimeout(timerId)
  }, [onDone])

  const pieces = useMemo(() => {
    return Array.from({ length: EMOJI_COUNT }, (_, index) => {
      // Use a prime multiplier for pseudo-random distribution across the width
      const leftPos = (index * 137) % 100
      const driftSide = index % 2 === 0 ? 1 : -1
      
      return {
        id: index,
        animationClass: INTRO_ANIMATIONS[index % INTRO_ANIMATIONS.length],
        style: {
          left: `${leftPos}%`,
          animationDelay: `${(index % 15) * 0.08}s`,
          animationDuration: `${1.4 + (index % 9) * 0.2}s`,
          fontSize: `${1.2 + (index % 6) * 0.4}rem`,
          '--drift-x': `${driftSide * (10 + (index % 7) * 12)}vw`,
          '--spin-deg': `${180 + (index % 8) * 90}deg`,
          '--end-scale': `${0.8 + (index % 5) * 0.2}`,
          zIndex: Math.floor(index / 5),
        } as IntroPieceStyle,
      }
    })
  }, [])

  return (
    <ScreenContainer
      className="comic-theme intro-screen"
      outside={
        <div className="intro-emoji-layer" aria-hidden="true">
          {pieces.map((piece) => (
            <span key={piece.id} className={`intro-emoji-piece ${piece.animationClass}`} style={piece.style}>
              {avatar}
            </span>
          ))}
        </div>
      }
    >
      <div className="intro-card">
        <div className="intro-avatar">{avatar}</div>
        <h1 className="intro-title">LET&apos;S GO!</h1>
        <p className="intro-subtitle">Get ready for the mind game</p>
      </div>
    </ScreenContainer>
  )
}
