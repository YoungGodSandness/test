import type { PropsWithChildren, ReactNode } from 'react'

interface ScreenContainerProps extends PropsWithChildren {
  className?: string
  outside?: ReactNode
  badge?: ReactNode
}

export function ScreenContainer({ children, className, outside, badge }: ScreenContainerProps) {
  const containerClassName = ['app-screen', className].filter(Boolean).join(' ')

  return (
    <main className={containerClassName}>
      {outside}
      <div className="screen-card-wrapper">
        {badge}
        <div className="screen-card">{children}</div>
      </div>
    </main>
  )
}
