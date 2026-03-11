import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'danger'
}

export function PrimaryButton({
  children,
  className,
  variant = 'solid',
  ...buttonProps
}: PropsWithChildren<PrimaryButtonProps>) {
  const classes = ['button', `button-${variant}`, className].filter(Boolean).join(' ')

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
