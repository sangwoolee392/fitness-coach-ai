# n8n to App Converter

## Project Overview

This project converts n8n workflows into production-ready Next.js/React web applications. The workflow ensures n8n integrations are optimized for web app consumption, builds clean frontends, and deploys them seamlessly to Vercel with CI/CD.

**End-to-End Flow**: n8n Workflow → Frontend App → GitHub → Vercel Deployment

---

## Development Workflow

### Phase 1: n8n Workflow Optimization

- Review workflow for proper webhook/API endpoint setup
- Validate data intake format (request body structure)
- Ensure clean data output (response format for frontend)
- Test workflow endpoints for reliability
- Document workflow configuration

**Key Questions:**

- Can the workflow accept data from a web form/API call?
- Does it return structured data the frontend can parse?
- Are error cases handled gracefully?

### Phase 2: Frontend Development

- Build Next.js/React application locally
- Connect to n8n workflow endpoints
- Implement UI/UX based on workflow functionality
- Test data flow end-to-end
- Optimize for production

**Tech Stack:**

- Next.js (React framework)
- TypeScript (recommended)
- TailwindCSS (styling)

### Phase 3: Deployment Pipeline

1. Push code to GitHub repository
2. Connect GitHub repo to Vercel
3. Configure environment variables (n8n endpoints, API keys)
4. Deploy to production
5. Future updates auto-deploy on git push

---

## Tools & Integrations

### Available Tools

- **n8n MCP**: Access to your n8n instance, view/modify workflows, understand node configurations
- **n8n Skill**: Specialized commands for n8n workflow operations
- **Frontend Designer Skill**: UI/UX design and component generation
- **GitHub MCP**: Push changes to repositories, manage branches

### External Services

- **n8n Instance**: Provided by user when working on specific workflows
- **Vercel**: Deployment platform with GitHub integration
- **GitHub**: Version control and CI/CD trigger

---

## Project Structure

```text
n8n-to-app/
├── apps/
│   ├── app-name-1/
│   │   ├── frontend/          # Next.js application
│   │   │   ├── src/
│   │   │   ├── public/
│   │   │   ├── package.json
│   │   │   └── next.config.js
│   │   ├── workflow-docs/     # n8n workflow documentation
│   │   │   ├── workflow.json  # Exported n8n workflow
│   │   │   └── README.md      # Workflow details
│   │   └── README.md          # App-specific docs
│   │
│   └── app-name-2/
│       └── ...
│
├── claude.md                  # This file
└── README.md                  # Repository overview
```

---

## Getting Started

### Prerequisites

- n8n instance running and accessible
- Node.js installed (v18+ recommended)
- GitHub account
- Vercel account
- MCP servers configured:
  - n8n MCP
  - GitHub MCP

### Adding a New App

1. **Create app directory**:

   ```bash
   mkdir -p apps/your-app-name/{frontend,workflow-docs}
   ```

2. **Provide n8n workflow details**:
   - Share n8n instance URL
   - Identify the workflow to convert
   - Export workflow JSON to `workflow-docs/`

3. **Validate workflow**:
   - Test webhook/API endpoint
   - Document expected input/output
   - Note any required environment variables

4. **Initialize frontend**:

   ```bash
   cd apps/your-app-name/frontend
   npx create-next-app@latest . --typescript --tailwind --app
   ```

5. **Build and iterate**:
   - Connect to n8n endpoints
   - Test locally
   - Push to GitHub when ready

---

## Best Practices

### n8n Workflow Requirements

- Use **Webhook** or **HTTP Request** nodes for app communication
- Return **JSON responses** with consistent structure
- Include **error handling** (try-catch, error paths)
- Set appropriate **response codes** (200, 400, 500)
- Document **required fields** and **data types**

**Example Response Structure**:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed"
}
```

### Frontend Conventions

- Store n8n endpoint URLs in `.env.local` (never commit)
- Use environment variables for all sensitive data
- Implement loading states for async requests
- Handle errors gracefully with user-friendly messages
- Add basic form validation before sending to n8n

### GitHub Workflow

- Create feature branches for new work
- Write descriptive commit messages
- Keep commits atomic and focused
- Push to main/master only when tested

### Vercel Deployment

- Add environment variables in Vercel dashboard
- Use different env vars for preview vs production
- Test preview deployments before merging to main
- Monitor build logs for errors

---

## Common Patterns

### n8n Webhook Setup

1. Add Webhook node to workflow
2. Set HTTP Method (usually POST)
3. Configure Response Mode (Last Node)
4. Copy webhook URL for frontend

### Frontend API Call

```typescript
// Example: Calling n8n workflow from Next.js
const response = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ...formData })
});

const result = await response.json();
```

---

## Quick Reference

**Start new app**: Create folder in `/apps`, set up workflow, initialize Next.js

**Test locally**: `npm run dev` in frontend directory

**Deploy**: Push to GitHub, Vercel auto-deploys

**Update workflow**: Modify in n8n, test with frontend, document changes

**Update frontend**: Make changes locally, test, commit, push (auto-deploys)

---

## Notes

- n8n instance access is provided per-workflow basis (not stored in repo)
- Keep workflows simple and focused for easier frontend integration
- Document any custom n8n nodes or complex configurations
- Use TypeScript for better type safety with n8n responses
