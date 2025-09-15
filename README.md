# PitchPro - Build Investor-Ready Pitches

A comprehensive Base Mini App that guides founders through pitch deck creation and connects them with investors through a structured, gamified process.

## 🚀 Features

### Core Functionality
- **📋 Pitch Deck Structure Guide**: Step-by-step framework for creating compelling pitch decks with pre-filled templates
- **✅ Investor Readiness Checklist**: Dynamic checklist ensuring founders are fully prepared for investor interactions
- **📊 Progress Tracking**: Visual progress indicators and preparedness scores with gamification
- **🤝 Curated Dealflow** *(Future Feature)*: Connect well-prepared founders with interested investors

### Technical Features
- **🎯 Farcaster Integration**: Seamless social sharing and identity management via Farcaster
- **💰 Micro-transactions**: Flexible pricing model with pay-per-feature options
- **📱 Mobile-First Design**: Optimized for mobile devices and Farcaster frames
- **🔒 Production Ready**: Error handling, TypeScript, and comprehensive testing

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React hooks with local storage
- **Deployment**: Vercel with serverless functions
- **Social Integration**: Farcaster Frames API
- **Blockchain**: Base network for transactions

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Git

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/2a7e9653-7817-4933-b9d8-9b972d7bcbcf.git
   cd 2a7e9653-7817-4933-b9d8-9b972d7bcbcf
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration values.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── AppShell.tsx     # Main app layout
│   ├── PitchDeckBuilder.tsx
│   ├── InvestorReadinessChecklist.tsx
│   └── ProgressTracker.tsx
├── lib/                 # Utility functions and constants
│   ├── utils.ts         # Helper functions
│   └── constants.ts     # App constants and data
├── pages/               # Next.js pages and API routes
│   ├── api/            # API endpoints
│   ├── _app.tsx        # App wrapper
│   └── index.tsx       # Home page
├── public/             # Static assets
├── styles/             # Global styles
├── types/              # TypeScript type definitions
└── __tests__/          # Test files
```

## 🎨 Design System

### Colors
- **Primary**: `hsl(230 70% 50%)` - Main brand color
- **Accent**: `hsl(170 70% 45%)` - Success and highlights
- **Background**: `hsl(220 30% 97%)` - Main background
- **Surface**: `hsl(0 0% 100%)` - Cards and surfaces

### Typography
- **Display**: `text-4xl font-bold` - Headlines
- **Heading**: `text-2xl font-semibold` - Section headers
- **Body**: `text-base font-normal` - Main content

### Components
- **Card**: Elevated containers with shadow
- **Button**: Primary, secondary, and destructive variants
- **ProgressBar**: Visual progress indicators
- **Textarea**: Multi-line text input

## 🔧 API Endpoints

### Frame API (`/api/frame`)
Handles Farcaster frame interactions and button clicks.

**Request Body:**
```json
{
  "buttonIndex": 1,
  "fid": "12345",
  "castId": "0x..."
}
```

**Response:**
```json
{
  "image": "https://domain.com/frame-image.png",
  "buttons": [
    {
      "label": "Start Pitch Deck",
      "action": "post",
      "target": "/api/frame"
    }
  ]
}
```

### Data API (`/api/data`)
CRUD operations for founder data, pitch decks, and checklists.

## 💰 Business Model

### Pricing Structure
- **Pay-per-pitch-review**: $5.00 for expert feedback
- **Premium features**: $0.50 each (advanced analytics, investor visibility)
- **Subscription**: $15/month for unlimited access
- **Lifetime**: $99 one-time purchase

### Micro-transactions
- Integrated with Base wallet for secure payments
- Feature gating based on user progress
- Revenue optimization through strategic upsells

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables
```env
NEXT_PUBLIC_BASE_APP_ID=your_base_app_id
NEXT_PUBLIC_BASE_CHAIN_ID=8453
NEXT_PUBLIC_FARCASTER_CLIENT_ID=your_farcaster_client_id
FARCASTER_CLIENT_SECRET=your_farcaster_client_secret
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📱 Farcaster Integration

### Frame Setup
- Meta tags configured in `public/frame.html`
- Interactive buttons for navigation
- Image generation for dynamic content

### Identity Management
- Farcaster ID resolution for user identification
- Social graph integration for networking
- Profile data synchronization

## 🔒 Security

- TypeScript for type safety
- Input validation and sanitization
- Secure API endpoints with proper authentication
- Environment variable protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and Tailwind CSS
- Powered by Base network
- Integrated with Farcaster protocol
- Designed for the future of social commerce

## 📞 Support

For support, email support@pitchpro.app or join our Discord community.

---

**Made with ❤️ for founders building the next big thing**

