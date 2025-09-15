'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ChecklistItem } from '@/types'
import { CHECKLIST_ITEMS, MICRO_TRANSACTION_PRICES } from '@/lib/constants'
import { CheckCircle, Circle, DollarSign } from 'lucide-react'

interface InvestorReadinessChecklistProps {
  checklistItems: ChecklistItem[]
  onToggleItem: (itemId: string) => void
  onPurchaseFeature: (featureType: string) => void
}

export function InvestorReadinessChecklist({
  checklistItems,
  onToggleItem,
  onPurchaseFeature
}: InvestorReadinessChecklistProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = ['all', ...Array.from(new Set(CHECKLIST_ITEMS.map(item => item.category)))]

  const filteredItems = selectedCategory === 'all'
    ? checklistItems
    : checklistItems.filter(item => item.category === selectedCategory)

  const completedItems = checklistItems.filter(item => item.isCompleted).length
  const totalItems = checklistItems.length
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0

  const getCategoryProgress = (category: string) => {
    const categoryItems = checklistItems.filter(item => item.category === category)
    const completedCategoryItems = categoryItems.filter(item => item.isCompleted).length
    return categoryItems.length > 0 ? (completedCategoryItems / categoryItems.length) * 100 : 0
  }

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Investor Readiness Checklist
        </h3>
        <div className="text-sm text-text-secondary">
          {completedItems} of {totalItems} completed
        </div>
      </div>

      <div className="mb-6">
        <ProgressBar
          progress={progress}
          label="Overall Progress"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? 'All Categories' : category}
            {category !== 'all' && (
              <span className="ml-2 text-xs">
                ({Math.round(getCategoryProgress(category))}%)
              </span>
            )}
          </Button>
        ))}
      </div>

      {/* Checklist Items */}
      <div className="space-y-4">
        {filteredItems.map(item => {
          const checklistItem = CHECKLIST_ITEMS.find(ci => ci.id === item.itemId)
          if (!checklistItem) return null

          return (
            <div
              key={item.itemId}
              className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <button
                onClick={() => onToggleItem(item.itemId)}
                className="flex-shrink-0 mt-1"
              >
                {item.isCompleted ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
              </button>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`font-medium ${item.isCompleted ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                      {checklistItem.taskDescription}
                    </h4>
                    <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-text-secondary rounded mt-1">
                      {checklistItem.category}
                    </span>
                  </div>

                  {item.completionTimestamp && (
                    <span className="text-xs text-text-secondary">
                      Completed {item.completionTimestamp.toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Micro-transaction Options */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="text-md font-semibold text-text-primary mb-4">
          Premium Features
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-text-primary">Pitch Review</h5>
              <span className="text-lg font-bold text-primary">
                ${MICRO_TRANSACTION_PRICES.PITCH_REVIEW}
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-3">
              Get expert feedback on your pitch deck from experienced investors.
            </p>
            <Button
              size="sm"
              onClick={() => onPurchaseFeature('pitch_review')}
              className="w-full"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Purchase Review
            </Button>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium text-text-primary">Advanced Analytics</h5>
              <span className="text-lg font-bold text-primary">
                ${MICRO_TRANSACTION_PRICES.ADVANCED_ANALYTICS}
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-3">
              Unlock detailed analytics and insights about your pitch performance.
            </p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onPurchaseFeature('advanced_analytics')}
              className="w-full"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Unlock Analytics
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

