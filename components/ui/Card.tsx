import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'elevated'
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface rounded-lg border border-gray-200 p-6',
        variant === 'elevated' && 'shadow-card',
        className
      )}
    >
      {children}
    </div>
  )
}

