import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { AppShell } from '@/components/AppShell'

// Mock the child components
jest.mock('@/components/PitchDeckBuilder', () => ({
  PitchDeckBuilder: ({ sections, onUpdateSection, onSave }: any) => (
    <div data-testid="pitch-deck-builder">
      <h2>Pitch Deck Builder</h2>
      <button onClick={() => onUpdateSection('problem', 'Test content')}>
        Update Section
      </button>
      <button onClick={onSave}>Save</button>
    </div>
  )
}))

jest.mock('@/components/InvestorReadinessChecklist', () => ({
  InvestorReadinessChecklist: ({ checklistItems, onToggleItem, onPurchaseFeature }: any) => (
    <div data-testid="checklist">
      <h2>Investor Readiness Checklist</h2>
      <button onClick={() => onToggleItem('financial-projections')}>
        Toggle Item
      </button>
      <button onClick={() => onPurchaseFeature('pitch_review')}>
        Purchase Feature
      </button>
    </div>
  )
}))

jest.mock('@/components/ProgressTracker', () => ({
  ProgressTracker: ({ onPurchaseBoost }: any) => (
    <div data-testid="progress-tracker">
      <h2>Progress Tracker</h2>
      <button onClick={onPurchaseBoost}>Purchase Boost</button>
    </div>
  )
}))

describe('AppShell', () => {
  beforeEach(() => {
    // Clear all mocks
    jest.clearAllMocks()
  })

  it('renders the app shell with header', () => {
    render(<AppShell />)

    expect(screen.getByText('PitchPro')).toBeInTheDocument()
    expect(screen.getByText('Build investor-ready pitches')).toBeInTheDocument()
  })

  it('displays navigation tabs', () => {
    render(<AppShell />)

    expect(screen.getByText('Pitch Deck')).toBeInTheDocument()
    expect(screen.getByText('Checklist')).toBeInTheDocument()
    expect(screen.getByText('Progress')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
  })

  it('shows pitch deck builder by default', () => {
    render(<AppShell />)

    expect(screen.getByTestId('pitch-deck-builder')).toBeInTheDocument()
    expect(screen.getByText('Pitch Deck Builder')).toBeInTheDocument()
  })

  it('switches to checklist tab', () => {
    render(<AppShell />)

    const checklistTab = screen.getByText('Checklist')
    fireEvent.click(checklistTab)

    expect(screen.getByTestId('checklist')).toBeInTheDocument()
    expect(screen.getByText('Investor Readiness Checklist')).toBeInTheDocument()
  })

  it('switches to progress tab', () => {
    render(<AppShell />)

    const progressTab = screen.getByText('Progress')
    fireEvent.click(progressTab)

    expect(screen.getByTestId('progress-tracker')).toBeInTheDocument()
    expect(screen.getByText('Progress Tracker')).toBeInTheDocument()
  })

  it('displays user profile information', () => {
    render(<AppShell />)

    const profileTab = screen.getByText('Profile')
    fireEvent.click(profileTab)

    expect(screen.getByText('@founder123')).toBeInTheDocument()
    expect(screen.getByText('FID: 12345')).toBeInTheDocument()
  })

  it('shows preparedness score', () => {
    render(<AppShell />)

    // The score should be displayed in the header
    expect(screen.getByText('Score')).toBeInTheDocument()
    expect(screen.getByText('/ 100')).toBeInTheDocument()
  })
})

