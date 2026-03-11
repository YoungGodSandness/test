import { useMemo } from 'react'

const CONFETTI_COUNT = 48
const COLORS = ['#2ec4b6', '#ff9f1c', '#e71d36', '#5c7cfa']

interface PieceStyle {
  left: string
  top: string
  animationDelay: string
  animationDuration: string
  backgroundColor: string
  transform: string
}

export function Confetti() {
  const pieces = useMemo(() => {
    return Array.from({ length: CONFETTI_COUNT }, (_, index) => {
      // Use pseudo-random horizontal placement
      const left = `${(index * 131) % 100}%`
      const top = `${(index % 8) * -15}px`
      const color = COLORS[index % COLORS.length]
      const rotation = (index * 23) % 360
      const delay = `${(index % 20) * 0.08}s`
      const duration = `${2.4 + (index % 7) * 0.25}s`

      const style: PieceStyle = {
        left,
        top,
        animationDelay: delay,
        animationDuration: duration,
        backgroundColor: color,
        transform: `translate3d(0, -30px, 0) rotate(${rotation}deg)`,
      }

      return {
        id: index,
        style,
      }
    })
  }, [])

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((piece) => (
        <span key={piece.id} className="confetti-piece" style={piece.style} />
      ))}
    </div>
  )
}
