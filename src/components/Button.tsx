import React from 'react'
import clsx from 'clsx'

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }> = ({ children, variant = 'primary', className, ...props }) => {
  const base = 'px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2'
  const cls = clsx(base, variant === 'primary' ? 'bg-primary-500 text-white hover:bg-primary-600' : 'bg-transparent border', className)
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
