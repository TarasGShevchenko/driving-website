import { ReactNode } from 'react'
import Link from 'next/link'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'outline' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const variantClasses = {
  outline: 'bg-transparent text-[#ffca3e] hover:bg-[#ffca3e] hover:text-[#1b1b1b]',
  filled: 'bg-[#ffca3e] text-[#1b1b1b] hover:bg-transparent hover:text-[#ffca3e]',
}

const sizeClasses = {
  sm: 'px-5 py-2 text-[13px]',
  md: 'px-8 py-3 text-base',
  lg: 'min-w-[260px] px-10 py-5 text-lg',
}

/** Yellow pill button. Renders a Next <Link> when `href` is given, otherwise a <button>. */
export function Button({
  children,
  href,
  onClick,
  variant = 'outline',
  size = 'sm',
  className = '',
}: ButtonProps) {
  const classes = `inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-[#ffca3e] font-bold shadow-md transition-all duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
