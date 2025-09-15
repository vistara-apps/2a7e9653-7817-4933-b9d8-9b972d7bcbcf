export const PITCH_DECK_SECTIONS = [
  {
    id: 'problem',
    title: 'The Problem',
    description: 'Clearly define the problem your startup solves. Make it relatable and compelling.',
    contentTemplate: `# The Problem

## Current Situation
Describe the current state of affairs that creates this problem.

## Impact
Explain why this problem matters and its consequences.

## Target Audience
Who experiences this problem most acutely?

## Market Size
Quantify the scope of the problem if possible.`
  },
  {
    id: 'solution',
    title: 'Your Solution',
    description: 'Present your product/service as the ideal solution to the problem.',
    contentTemplate: `# Your Solution

## Product Overview
What is your product/service?

## Key Features
List the main features that address the problem.

## Unique Value Proposition
What makes your solution different and better?

## How It Works
Briefly explain the user experience.`
  },
  {
    id: 'market',
    title: 'Market Opportunity',
    description: 'Demonstrate the size and growth potential of your target market.',
    contentTemplate: `# Market Opportunity

## Total Addressable Market (TAM)
Size of the entire market opportunity.

## Serviceable Addressable Market (SAM)
The portion of TAM you can realistically serve.

## Serviceable Obtainable Market (SOM)
The portion of SAM you can capture in the near term.

## Market Growth
Historical and projected growth rates.`
  },
  {
    id: 'product',
    title: 'Product Demo',
    description: 'Show your product in action through screenshots, mockups, or a live demo.',
    contentTemplate: `# Product Demo

## Key Screenshots/Mockups
[Insert images here]

## User Flow
Describe the typical user journey.

## Technical Highlights
Any impressive technical achievements.

## Current Status
Development stage and timeline to launch.`
  },
  {
    id: 'traction',
    title: 'Traction & Validation',
    description: 'Show evidence of market validation and early success metrics.',
    contentTemplate: `# Traction & Validation

## Key Metrics
- User growth
- Revenue figures
- Engagement rates
- Customer acquisition costs

## Milestones Achieved
List significant accomplishments.

## Customer Testimonials
Quotes from satisfied users/customers.

## Partnerships
Any strategic partnerships or endorsements.`
  },
  {
    id: 'business-model',
    title: 'Business Model',
    description: 'Explain how your company makes money and achieves profitability.',
    contentTemplate: `# Business Model

## Revenue Streams
How do you generate revenue?

## Pricing Strategy
How do you price your product/service?

## Customer Acquisition
How do you acquire and retain customers?

## Unit Economics
Key metrics like CAC, LTV, and gross margins.`
  },
  {
    id: 'competition',
    title: 'Competition',
    description: 'Acknowledge the competitive landscape and your competitive advantages.',
    contentTemplate: `# Competition

## Direct Competitors
Companies offering similar solutions.

## Indirect Competitors
Companies solving the same problem differently.

## Competitive Advantages
What makes you uniquely positioned to win?

## Market Position
Where do you fit in the competitive landscape?`
  },
  {
    id: 'team',
    title: 'Team',
    description: 'Introduce your founding team and key advisors.',
    contentTemplate: `# Team

## Founders
- Name, role, background, and relevant experience

## Key Team Members
- Name, role, background, and relevant experience

## Advisors
- Name, background, and value they bring

## Board Members
- Name, background, and value they bring`
  },
  {
    id: 'financials',
    title: 'Financial Projections',
    description: 'Present realistic financial projections and funding requirements.',
    contentTemplate: `# Financial Projections

## Historical Financials
Revenue, expenses, and profitability (if applicable).

## 3-Year Projections
Revenue, expenses, and profitability forecasts.

## Key Assumptions
Underlying assumptions for your projections.

## Funding Requirements
How much capital you need and how you'll use it.`
  },
  {
    id: 'ask',
    title: 'The Ask',
    description: 'Clearly state what you're asking for and what you'll deliver in return.',
    contentTemplate: `# The Ask

## Funding Amount
How much capital are you seeking?

## Use of Funds
How will you deploy the capital?

## Ownership Stake
What percentage of the company are you offering?

## Milestones
What will you achieve with the funding?

## Exit Strategy
Potential paths to liquidity for investors.`
  }
]

export const CHECKLIST_ITEMS = [
  {
    id: 'financial-projections',
    taskDescription: 'Prepare detailed 3-year financial projections',
    category: 'Financial'
  },
  {
    id: 'market-analysis',
    taskDescription: 'Complete comprehensive market analysis and sizing',
    category: 'Market'
  },
  {
    id: 'competitive-analysis',
    taskDescription: 'Conduct thorough competitive analysis',
    category: 'Market'
  },
  {
    id: 'customer-validation',
    taskDescription: 'Validate product-market fit with target customers',
    category: 'Product'
  },
  {
    id: 'mvp-development',
    taskDescription: 'Build and test minimum viable product',
    category: 'Product'
  },
  {
    id: 'user-testing',
    taskDescription: 'Conduct user testing and gather feedback',
    category: 'Product'
  },
  {
    id: 'team-building',
    taskDescription: 'Assemble core founding team with complementary skills',
    category: 'Team'
  },
  {
    id: 'advisors-network',
    taskDescription: 'Build network of industry advisors and mentors',
    category: 'Team'
  },
  {
    id: 'legal-structure',
    taskDescription: 'Set up proper legal structure and incorporation',
    category: 'Legal'
  },
  {
    id: 'intellectual-property',
    taskDescription: 'Secure intellectual property rights and trademarks',
    category: 'Legal'
  },
  {
    id: 'regulatory-compliance',
    taskDescription: 'Ensure regulatory compliance for your industry',
    category: 'Legal'
  },
  {
    id: 'pitch-deck-refinement',
    taskDescription: 'Refine pitch deck based on investor feedback',
    category: 'Presentation'
  },
  {
    id: 'elevator-pitch',
    taskDescription: 'Craft compelling 30-second elevator pitch',
    category: 'Presentation'
  },
  {
    id: 'investor-targeting',
    taskDescription: 'Identify and research target investors',
    category: 'Networking'
  },
  {
    id: 'network-building',
    taskDescription: 'Build relationships with potential investors',
    category: 'Networking'
  }
]

export const MICRO_TRANSACTION_PRICES = {
  PITCH_REVIEW: 5.00,
  ADVANCED_ANALYTICS: 0.50,
  INVESTOR_VISIBILITY: 0.50,
  PREPAREDNESS_BOOST: 0.50
}

export const PREPAREDNESS_THRESHOLDS = {
  EXCELLENT: 90,
  GOOD: 75,
  FAIR: 60,
  NEEDS_IMPROVEMENT: 0
}

