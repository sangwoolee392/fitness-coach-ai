# FitCoach AI - Gamified Fitness Coach Web App

A professional, minimalistic fitness coach web application powered by n8n and OpenAI. Features a clean chat interface with gamification elements to keep users engaged.

## Features

### 🤖 AI-Powered Coaching
- Personalized workout plans
- Nutrition and meal advice
- Exercise form guidance
- Progress tracking insights

### 🎮 Gamification System
- **7 Level Progression**: Newcomer → Starter → Athlete → Champion → Legend → Iron Will → Unstoppable
- **7 Achievement Badges**: Unlock badges for consistency, dedication, and milestones
- **Streak Tracking**: Daily streak counter to maintain consistency
- **Stats Dashboard**: Track total messages, workouts, and nutrition conversations

### 💪 Professional Design
- Clean, minimalistic interface
- Smooth animations (Framer Motion)
- Responsive layout (desktop-optimized)
- No AI-generated aesthetic

### 💾 Data Persistence
- Browser localStorage for anonymous usage
- Message history (last 100 messages)
- Progress tracking across sessions

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```
fitness-coach/
├── frontend/
│   ├── app/
│   │   ├── api/chat/route.ts    # n8n webhook proxy
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Main chat page
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── TypingIndicator.tsx
│   │   ├── gamification/
│   │   │   ├── ProgressPanel.tsx
│   │   │   └── AchievementToast.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── ProgressBar.tsx
│   ├── lib/
│   │   ├── api.ts                # API utilities
│   │   ├── gamification.ts       # Level/badge logic
│   │   └── storage.ts            # localStorage utilities
│   ├── stores/
│   │   └── chatStore.ts          # Zustand store
│   └── types/
│       └── index.ts              # TypeScript types
└── workflow-docs/
    └── fitness-coach-import.json # n8n workflow

```

## Setup Instructions

### 1. n8n Workflow Setup

1. Go to your n8n instance: https://raul90436300.app.n8n.cloud
2. Import the workflow from `workflow-docs/fitness-coach-import.json`
3. Add your OpenAI API key to the "OpenAI Chat" node
4. Activate the workflow
5. Copy the webhook URL (Production URL)

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cat > .env.local << EOL
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://raul90436300.app.n8n.cloud/webhook/fitness-coach
EOL

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Test the Integration

1. Send a test message: "Create a beginner workout plan"
2. Verify the AI coach responds
3. Check that stats and progress update correctly

## Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Deployment to Vercel

### Via GitHub

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: FitCoach AI"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable: `NEXT_PUBLIC_N8N_WEBHOOK_URL`
   - Deploy!

### Via Vercel CLI

```bash
npm i -g vercel
vercel
```

## Gamification Details

### Level System
- Level 1 (Newcomer): 0 messages
- Level 2 (Starter): 5 messages
- Level 3 (Athlete): 15 messages
- Level 4 (Champion): 30 messages
- Level 5 (Legend): 50 messages
- Level 6 (Iron Will): 75 messages
- Level 7 (Unstoppable): 100 messages

### Badges
- 🎯 First Step: Send first message
- 📅 Consistent: 3-day streak
- 🏋️ Workout Fan: 5 workout conversations
- 🥗 Nutrition Pro: 5 nutrition conversations
- ⚡ Week Warrior: 7-day streak
- 💎 Dedicated: 50 total messages
- 👑 Living Legend: Reach level 7

## API Integration

The frontend communicates with n8n through a Next.js API route (`/api/chat`):

```typescript
// Request format
{
  "message": "user question",
  "userContext": {
    "messageCount": 10,
    "level": 2,
    "workoutCount": 3,
    "nutritionCount": 5
  }
}

// Expected response
{
  "success": true,
  "response": "AI coach response",
  "timestamp": "2026-01-30T..."
}
```

## Customization

### Colors (tailwind.config.ts)
```typescript
colors: {
  primary: "#2563eb",    // Blue
  secondary: "#10b981",  // Green
  accent: "#f59e0b",     // Amber
}
```

### Levels (lib/gamification.ts)
Modify the `LEVELS` array to change progression

### Badges (lib/gamification.ts)
Modify the `BADGE_DEFINITIONS` array to add/remove badges

## Troubleshooting

### n8n Webhook Not Responding
- Check webhook URL in `.env.local`
- Verify n8n workflow is active
- Test webhook directly with curl

### Data Not Persisting
- Check browser localStorage is enabled
- Clear localStorage and refresh: `localStorage.clear()`

### Animations Laggy
- Reduce Framer Motion animations in components
- Check browser performance

## Future Enhancements

- [ ] Add workout history log
- [ ] Implement meal plan templates
- [ ] Add social sharing for achievements
- [ ] Create PDF export for plans
- [ ] Add voice input for hands-free
- [ ] Mobile responsive version

## License

MIT

## Support

For issues or questions, refer to the main project documentation in `/claude.md`
