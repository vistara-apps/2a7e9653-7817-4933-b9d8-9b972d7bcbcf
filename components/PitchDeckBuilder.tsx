'use client'

import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { PITCH_DECK_SECTIONS } from '@/lib/constants'
import { PitchDeckSection } from '@/types'
import { ChevronLeft, ChevronRight, Save, Eye } from 'lucide-react'

interface PitchDeckBuilderProps {
  sections: PitchDeckSection[]
  onUpdateSection: (sectionId: string, content: string) => void
  onSave: () => void
}

export function PitchDeckBuilder({
  sections,
  onUpdateSection,
  onSave
}: PitchDeckBuilderProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [currentContent, setCurrentContent] = useState('')
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  const currentSection = PITCH_DECK_SECTIONS[currentSectionIndex]
  const currentSectionData = sections.find(s => s.sectionId === currentSection.id)

  useEffect(() => {
    if (currentSectionData) {
      setCurrentContent(currentSectionData.content)
    } else {
      setCurrentContent(currentSection.contentTemplate)
    }
  }, [currentSectionIndex, currentSectionData])

  const handleContentChange = (content: string) => {
    setCurrentContent(content)
  }

  const handleSave = () => {
    onUpdateSection(currentSection.id, currentContent)
    onSave()
  }

  const handleNext = () => {
    if (currentSectionIndex < PITCH_DECK_SECTIONS.length - 1) {
      handleSave()
      setCurrentSectionIndex(currentSectionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentSectionIndex > 0) {
      handleSave()
      setCurrentSectionIndex(currentSectionIndex - 1)
    }
  }

  const completedSections = sections.filter(s => s.progressStatus === 'completed').length
  const progress = (completedSections / PITCH_DECK_SECTIONS.length) * 100

  if (isPreviewMode) {
    return (
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-text-primary">
            Pitch Deck Preview
          </h3>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsPreviewMode(false)}
          >
            Edit Mode
          </Button>
        </div>

        <div className="space-y-6">
          {PITCH_DECK_SECTIONS.map((section, index) => {
            const sectionData = sections.find(s => s.sectionId === section.id)
            const content = sectionData?.content || section.contentTemplate

            return (
              <div key={section.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <h4 className="text-xl font-semibold text-text-primary mb-2">
                  {index + 1}. {section.title}
                </h4>
                <div className="text-text-secondary whitespace-pre-wrap">
                  {content}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Pitch Deck Builder
        </h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsPreviewMode(true)}
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </div>

      <div className="mb-6">
        <ProgressBar
          progress={progress}
          label={`Section ${currentSectionIndex + 1} of ${PITCH_DECK_SECTIONS.length}`}
        />
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xl font-semibold text-text-primary mb-2">
            {currentSection.title}
          </h4>
          <p className="text-text-secondary mb-4">
            {currentSection.description}
          </p>
        </div>

        <Textarea
          value={currentContent}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Start writing your content here..."
          className="min-h-[300px]"
        />

        <div className="flex justify-between items-center pt-4">
          <Button
            variant="secondary"
            onClick={handlePrevious}
            disabled={currentSectionIndex === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-2">
            <Button variant="secondary" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>

            <Button
              onClick={handleNext}
              disabled={currentSectionIndex === PITCH_DECK_SECTIONS.length - 1}
            >
              Next
              <ChevronRight className="w-4 h-4 mr-2" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

