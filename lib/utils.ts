import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculatePreparednessScore(
  pitchDeckSections: any[],
  checklistItems: any[]
): number {
  const totalSections = 10 // Standard pitch deck sections
  const completedSections = pitchDeckSections.filter(s => s.progressStatus === 'completed').length
  const sectionScore = (completedSections / totalSections) * 60 // 60% weight

  const totalChecklistItems = checklistItems.length
  const completedChecklistItems = checklistItems.filter(i => i.isCompleted).length
  const checklistScore = totalChecklistItems > 0
    ? (completedChecklistItems / totalChecklistItems) * 40 // 40% weight
    : 0

  return Math.round(sectionScore + checklistScore)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

