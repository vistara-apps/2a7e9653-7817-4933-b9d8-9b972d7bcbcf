import type { NextApiRequest, NextApiResponse } from 'next'

interface FrameResponse {
  image: string
  buttons?: Array<{
    label: string
    action?: string
    target?: string
  }>
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FrameResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ image: 'Method not allowed' })
  }

  try {
    const { buttonIndex, fid, castId } = req.body

    // Handle different button interactions
    switch (buttonIndex) {
      case 1: // Start Pitch Deck
        return res.status(200).json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/frame-pitch-deck.png`,
          buttons: [
            { label: 'Continue Building', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'View Progress', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'Get Help', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` }
          ]
        })

      case 2: // View Checklist
        return res.status(200).json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/frame-checklist.png`,
          buttons: [
            { label: 'Complete Tasks', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'Back to Main', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` }
          ]
        })

      case 3: // Check Progress
        return res.status(200).json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/frame-progress.png`,
          buttons: [
            { label: 'Improve Score', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'Find Investors', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'Back to Main', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` }
          ]
        })

      default:
        // Default response
        return res.status(200).json({
          image: `${process.env.NEXT_PUBLIC_APP_URL}/frame-welcome.png`,
          buttons: [
            { label: 'Start Pitch Deck', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'View Checklist', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` },
            { label: 'Check Progress', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` }
          ]
        })
    }
  } catch (error) {
    console.error('Frame API error:', error)
    return res.status(500).json({
      image: `${process.env.NEXT_PUBLIC_APP_URL}/frame-error.png`,
      buttons: [
        { label: 'Try Again', action: 'post', target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` }
      ]
    })
  }
}

