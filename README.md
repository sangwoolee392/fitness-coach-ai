# n8n to App - Workflow to Web App Converter

Transform your n8n workflows into production-ready web applications with professional frontends.

## Overview

This project helps you convert n8n workflows into beautiful, functional web applications. Each app in the `/apps` directory is a complete, deployable web application connected to an n8n workflow.

## Current Apps

### 🏋️ FitCoach AI
**Location**: `apps/fitness-coach/`

A gamified fitness coach web application with:
- AI-powered workout and nutrition advice
- 7-level progression system
- Achievement badges and stats tracking
- Professional, clean interface
- Anonymous usage with localStorage

**Status**: ✅ Ready for deployment

[View App Documentation](apps/fitness-coach/README.md)

## Project Structure

```
n8n-to-app/
├── apps/
│   └── fitness-coach/          # FitCoach AI app
│       ├── frontend/            # Next.js application
│       └── workflow-docs/       # n8n workflow configuration
├── claude.md                    # Project guidelines
└── README.md                    # This file
```

## Quick Start

### For FitCoach AI

```bash
# Navigate to the app
cd apps/fitness-coach/frontend

# Install dependencies
npm install

# Create .env.local
echo "NEXT_PUBLIC_N8N_WEBHOOK_URL=https://raul90436300.app.n8n.cloud/webhook/fitness-coach" > .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Adding New Apps

1. Create app directory:
```bash
mkdir -p apps/your-app-name/{frontend,workflow-docs}
```

2. Build your n8n workflow with proper webhook endpoints

3. Create the frontend application

4. Document in the app's README.md

## Tech Stack

- **n8n**: Workflow automation and backend logic
- **Next.js**: React framework for frontends
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Vercel**: Deployment platform

## Deployment

Each app can be deployed independently to Vercel:

```bash
cd apps/your-app-name/frontend
vercel
```

Or connect via GitHub for automatic deployments.

## Documentation

- [Project Guidelines](claude.md) - Development workflow and best practices
- [FitCoach AI](apps/fitness-coach/README.md) - Full documentation for the fitness coach app

## n8n Instance

Apps connect to: https://raul90436300.app.n8n.cloud

## License

MIT

---

Built with ❤️ using n8n + Next.js
