'use client'

import React, { useState, useEffect } from 'react'
import { PitchDeckBuilder } from '@/components/PitchDeckBuilder'
import { InvestorReadinessChecklist } from '@/components/InvestorReadinessChecklist'
import { ProgressTracker } from '@/components/ProgressTracker'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PITCH_DECK_SECTIONS, CHECKLIST_ITEMS } from '@/lib/constants'
import { PitchDeckSection, ChecklistItem, Founder } from '@/types'
import { calculatePreparednessScore } from '@/lib/utils'
import { FileText, CheckSquare, BarChart3, User, Settings } from 'lucide-react'

type TabType = 'pitch-deck' | 'checklist' | 'progress' | 'profile'

export function AppShell() {
  const [activeTab, setActiveTab] = useState<TabType>('pitch-deck')
  const [founder, setFounder] = useState<Founder | null>(null)
  const [pitchDeckSections, setPitchDeckSections] = useState<PitchDeckSection[]>([])
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([])

  // Initialize data on component mount
  useEffect(() => {
    // Mock founder data - in real app, this would come from Farcaster API
    const mockFounder: Founder = {
      fid: '12345',
      warpcastUsername: 'founder123',
      pitchDeckProgress: 0,
      preparednessScore: 0,
      optInForDealflow: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setFounder(mockFounder)

    // Initialize pitch deck sections
    const initialSections: PitchDeckSection[] = PITCH_DECK_SECTIONS.map(section => ({
      sectionId: section.id,
      founderFid: mockFounder.fid,
      slideTitle: section.title,
      content: '',
      progressStatus: 'not_started' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    }))
    setPitchDeckSections(initialSections)

    // Initialize checklist items
    const initialChecklistItems: ChecklistItem[] = CHECKLIST_ITEMS.map(item => ({
      itemId: item.id,
      founderFid: mockFounder.fid,
      taskDescription: item.taskDescription,
      isCompleted: false,
      category: item.category,
      createdAt: new Date(),
      updatedAt: new Date()
    }))
    setChecklistItems(initialChecklistItems)
  }, [])

  // Update founder preparedness score whenever data changes
  useEffect(() => {
    if (founder) {
      const newScore = calculatePreparednessScore(pitchDeckSections, checklistItems)
      setFounder(prev => prev ? { ...prev, preparednessScore: newScore } : null)
    }
  }, [pitchDeckSections, checklistItems])

  const handleUpdateSection = (sectionId: string, content: string) => {
    setPitchDeckSections(prev =>
      prev.map(section =>
        section.sectionId === sectionId
          ? {
              ...section,
              content,
              progressStatus: content.trim() ? 'completed' : 'in_progress',
              updatedAt: new Date()
            }
          : section
      )
    )
  }

  const handleToggleChecklistItem = (itemId: string) => {
    setChecklistItems(prev =>
      prev.map(item =>
        item.itemId === itemId
          ? {
              ...item,
              isCompleted: !item.isCompleted,
              completionTimestamp: !item.isCompleted ? new Date() : undefined,
              updatedAt: new Date()
            }
          : item
      )
    )
  }

  const handleSave = () => {
    // In a real app, this would save to a backend
    console.log('Saving data...', { pitchDeckSections, checklistItems })
  }

  const handlePurchaseFeature = (featureType: string) => {
    // In a real app, this would handle micro-transactions
    console.log('Purchasing feature:', featureType)
    alert(`Feature "${featureType}" purchased successfully!`)
  }

  const tabs = [
    { id: 'pitch-deck' as TabType, label: 'Pitch Deck', icon: FileText },
    { id: 'checklist' as TabType, label: 'Checklist', icon: CheckSquare },
    { id: 'progress' as TabType, label: 'Progress', icon: BarChart3 },
    { id: 'profile' as TabType, label: 'Profile', icon: User }
  ]

  if (!founder) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading PitchPro...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 px-4 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-text-primary">PitchPro</h1>
            <p className="text-sm text-text-secondary">Build investor-ready pitches</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-text-secondary">Score</div>
            <div className="text-lg font-bold text-primary">{founder.preparednessScore}/100</div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b border-gray-200 px-4 py-2">
        <div className="max-w-md mx-auto">
          <div className="flex space-x-1">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex flex-col items-center py-2 px-1 rounded-md text-xs transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {activeTab === 'pitch-deck' && (
            <PitchDeckBuilder
              sections={pitchDeckSections}
              onUpdateSection={handleUpdateSection}
              onSave={handleSave}
            />
          )}

          {activeTab === 'checklist' && (
            <InvestorReadinessChecklist
              checklistItems={checklistItems}
              onToggleItem={handleToggleChecklistItem}
              onPurchaseFeature={handlePurchaseFeature}
            />
          )}

          {activeTab === 'progress' && (
            <ProgressTracker
              pitchDeckSections={pitchDeckSections}
              checklistItems={checklistItems}
              onPurchaseBoost={() => handlePurchaseFeature('preparedness_boost')}
            />
          )}

          {activeTab === 'profile' && (
            <Card>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  @{founder.warpcastUsername}
                </h3>
                <p className="text-text-secondary mb-4">
                  FID: {founder.fid}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Member since</span>
                    <span className="text-text-primary">
                      {founder.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Dealflow opt-in</span>
                    <span className={`font-medium ${founder.optInForDealflow ? 'text-green-600' : 'text-text-secondary'}`}>
                      {founder.optInForDealflow ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-4"
                  onClick={() => handlePurchaseFeature('investor_visibility')}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

