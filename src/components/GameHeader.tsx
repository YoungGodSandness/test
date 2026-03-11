interface GameHeaderProps {
  title: string
  subtitle?: string
}

export function GameHeader({ title, subtitle }: GameHeaderProps) {
  return (
    <header className="game-header">
      <p className="game-brand">Guess My Number</p>
      <h1 className="page-title">{title}</h1>
      {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
    </header>
  )
}
