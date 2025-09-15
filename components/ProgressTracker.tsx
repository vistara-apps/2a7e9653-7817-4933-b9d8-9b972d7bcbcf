'use client'

import React from 'react'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Button } from '@/components/ui/Button'
import { PITCH_DECK_SECTIONS, PREPAREDNESS_THRESHOLDS } from '@/lib/constants'
import { PitchDeckSection, ChecklistItem } from '@/types'
import { calculatePreparednessScore } from '@/lib/utils'
import { Trophy, TrendingUp, Users, DollarSign } from 'lucide-react'

interface ProgressTrackerProps {
  pitchDeckSections: PitchDeckSection[]
  checklistItems: ChecklistItem[]
  onPurchaseBoost: () => void
}

export function ProgressTracker({
  pitchDeckSections,
  checklistItems,
  onPurchaseBoost
}: ProgressTrackerProps) {
  const completedSections = pitchDeckSections.filter(s => s.progressStatus === 'completed').length
  const totalSections = PITCH_DECK_SECTIONS.length
  const sectionProgress = (completedSections / totalSections) * 100

  const completedChecklistItems = checklistItems.filter(i => i.isCompleted).length
  const totalChecklistItems = checklistItems.length
  const checklistProgress = totalChecklistItems > 0 ? (completedChecklistItems / totalChecklistItems) * 100 : 0

  const preparednessScore = calculatePreparednessScore(pitchDeckSections, checklistItems)

  const getScoreColor = (score: number) => {
    if (score >= PREPAREDNESS_THRESHOLDS.EXCELLENT) return 'text-green-600'
    if (score >= PREPAREDNESS_THRESHOLDS.GOOD) return 'text-blue-600'
    if (score >= PREPAREDNESS_THRESHOLDS.FAIR) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score: number) => {
    if (score >= PREPAREDNESS_THRESHOLDS.EXCELLENT) return 'Excellent'
    if (score >= PREPAREDNESS_THRESHOLDS.GOOD) return 'Good'
    if (score >= PREPAREDNESS_THRESHOLDS.FAIR) return 'Fair'
    return 'Needs Improvement'
  }

  const getScoreIcon = (score: number) => {
    if (score >= PREPAREDNESS_THRESHOLDS.EXCELLENT) return <Trophy className="w-6 h-6" />
    if (score >= PREPAREDNESS_THRESHOLDS.GOOD) return <TrendingUp className="w-6 h-6" />
    return <Users className="w-6 h-6" />
  }

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-text-primary">
          Your Progress
        </h3>
        <div className="flex items-center space-x-2">
          {getScoreIcon(preparednessScore)}
          <span className={`text-2xl font-bold ${getScoreColor(preparednessScore)}`}>
            {preparednessScore}
          </span>
          <span className="text-text-secondary">/ 100</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">
            Preparedness Score
          </span>
          <span className={`text-sm font-medium ${getScoreColor(preparednessScore)}`}>
            {getScoreLabel(preparednessScore)}
          </span>
        </div>
        <ProgressBar progress={preparednessScore} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-md font-semibold text-text-primary mb-3">
            Pitch Deck Progress
          </h4>
          <ProgressBar
            progress={sectionProgress}
            label={`${completedSections} of ${totalSections} sections completed`}
          />
        </div>

        <div>
          <h4 className="text-md font-semibold text-text-primary mb-3">
            Checklist Progress
          </h4>
          <ProgressBar
            progress={checklistProgress}
            label={`${completedChecklistItems} of ${totalChecklistItems} items completed`}
          />
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="text-md font-semibold text-text-primary mb-3">
          Score Breakdown
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Pitch Deck Completion (60%)</span>
            <span className="font-medium">{Math.round(sectionProgress * 0.6)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Checklist Completion (40%)</span>
            <span className="font-medium">{Math.round(checklistProgress * 0.4)}</span>
          </div>
        </div>
      </div>

      {/* Investor Visibility */}
      {preparednessScore >= PREPAREDNESS_THRESHOLDS.GOOD && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-md font-semibold text-green-800 mb-1">
                🎉 Investor Ready!
              </h4>
              <p className="text-sm text-green-700">
                Your preparedness score qualifies you for investor matching.
              </p>
            </div>
            <Button
              size="sm"
              onClick={onPurchaseBoost}
              className="bg-green-600 hover:bg-green-700"
            >
              <Users className="w-4 h-4 mr-2" />
              Find Investors
            </Button>
          </div>
        </div>
      )}

      {/* Improvement Suggestions */}
      {preparednessScore < PREPAREDNESS_THRESHOLDS.GOOD && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-md font-semibold text-blue-800 mb-2">
            💡 Quick Wins to Improve Your Score
          </h4>
          <ul className="text-sm text-blue-700 space-y-1">
            {sectionProgress < 100 && (
              <li>• Complete remaining pitch deck sections</li>
            )}
            {checklistProgress < 100 && (
              <li>• Finish high-impact checklist items</li>
            )}
            <li>• Consider premium features for expert guidance</li>
          </ul>
          <Button
            size="sm"
            variant="secondary"
            onClick={onPurchaseBoost}
            className="mt-3"
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Boost Score ($0.50)
          </Button>
        </div>
      )}
    </Card>
  )
}

