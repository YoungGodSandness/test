import { useEffect, useState } from 'react'
import { ScreenContainer } from './ScreenContainer'

export function LoadingScreen() {
  const [dots, setDots] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'))
    }, 450)

    // Animation starts with a short delay for a more polished feel
    const animationTimer = setTimeout(() => {
      setIsAnimating(true)
    }, 600)

    return () => {
      clearInterval(dotsInterval)
      clearTimeout(animationTimer)
    }
  }, [])

  return (
    <ScreenContainer className="loading-screen-container">
      <div className="loading-content">
        <div className={`loading-avatar-wrap ${isAnimating ? 'is-animating' : ''}`}>
          <span className="loading-emoji">✨</span>
        </div>
        <h1 className="loading-title">Getting Ready{dots}</h1>
        <p className="loading-subtitle">The mind reader is preparing...</p>
        
        <div className="loading-progress-wrap">
          <div className="loading-progress-bar"></div>
        </div>
      </div>
    </ScreenContainer>
  )
}
