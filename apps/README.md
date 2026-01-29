# Apps Directory

This directory contains all n8n-to-web-app projects. Each subdirectory represents a complete application with its frontend and workflow documentation.

## Structure

Each app follows this structure:

```text
app-name/
├── frontend/          # Next.js/React application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── next.config.js
├── workflow-docs/     # n8n workflow documentation
│   ├── workflow.json  # Exported n8n workflow
│   └── README.md      # Workflow details and setup
└── README.md          # App-specific documentation
```

## Creating a New App

1. Create a new directory with your app name:
   ```bash
   mkdir -p app-name/{frontend,workflow-docs}
   ```

2. Document your n8n workflow in `workflow-docs/`

3. Initialize Next.js in the `frontend/` directory:
   ```bash
   cd app-name/frontend
   npx create-next-app@latest . --typescript --tailwind --app
   ```

4. Create an app-specific README documenting:
   - What the app does
   - n8n workflow requirements
   - Environment variables needed
   - Deployment information

## Guidelines

- Keep app names lowercase with hyphens (e.g., `contact-form`, `data-processor`)
- Each app should be self-contained and independently deployable
- Document all n8n webhook URLs and configuration requirements
- Store environment variables in `.env.local` (never commit)
