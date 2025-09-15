export interface Founder {
  fid: string
  warpcastUsername: string
  pitchDeckProgress: number
  preparednessScore: number
  optInForDealflow: boolean
  createdAt: Date
  updatedAt: Date
}

export interface PitchDeckSection {
  sectionId: string
  founderFid: string
  slideTitle: string
  content: string
  progressStatus: 'not_started' | 'in_progress' | 'completed'
  createdAt: Date
  updatedAt: Date
}

export interface ChecklistItem {
  itemId: string
  founderFid: string
  taskDescription: string
  isCompleted: boolean
  completionTimestamp?: Date
  category: string
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  fid: string
  username: string
  displayName: string
  avatar?: string
  bio?: string
}

export interface PitchDeck {
  founder: Founder
  sections: PitchDeckSection[]
  checklistItems: ChecklistItem[]
  overallProgress: number
  preparednessScore: number
}

export interface MicroTransaction {
  id: string
  founderFid: string
  type: 'pitch_review' | 'advanced_analytics' | 'investor_visibility' | 'preparedness_boost'
  amount: number
  description: string
  timestamp: Date
  status: 'pending' | 'completed' | 'failed'
}

export interface InvestorMatch {
  investorId: string
  founderFid: string
  matchScore: number
  matchReason: string
  contactStatus: 'not_contacted' | 'contacted' | 'responded' | 'meeting_scheduled'
  createdAt: Date
}

