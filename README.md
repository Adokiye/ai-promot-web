# AI Prompt App

A lightweight AI-integrated web app built with React, TypeScript, and Vite. Users can input prompts, choose between Claude or OpenAI as the AI provider, and receive dynamically displayed responses.

## Features

- Prompt input with auto-resizing textarea
- AI provider toggle (Anthropic Claude / OpenAI)
- AI-powered responses with conversation context
- Chat history persisted
- Clear chat functionality
- Loading states with animated spinner
- Error handling with toast notifications
- Responsive design (mobile and desktop)

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tool
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — animations
- **Anthropic Claude API** + **OpenAI API** — AI responses

## Setup

1. Clone the repository:

```bash
git clone <repo-url>
cd ai-prompt-app
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root with your API key(s). You need at least one:

```
VITE_ANTHROPIC_API_KEY=your-anthropic-key-here
VITE_OPENAI_API_KEY=your-openai-key-here
```

See [Getting API Keys](#getting-api-keys) below for step-by-step instructions.

4. Start the development server:

```bash
npm run dev
```

5. Open the app in your browser at the URL shown in the terminal (typically `http://localhost:5173`).

6. Use the toggle in the header to switch between Claude and OpenAI.

## Getting API Keys

### Anthropic Claude API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in with your email or Google account
3. Click **API Keys** in the left sidebar
4. Click **Create Key**
5. Name it (e.g., "my-new-app") and click **Create Key**
6. Copy the key immediately (starts with `sk-ant-...`) — you won't see it again
7. Paste the key as `VITE_ANTHROPIC_API_KEY` in your `.env` file

### OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in with your email, Google, or Microsoft account
3. Click your profile icon (top-right) and select **API keys** (or go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys))
4. Click **Create new secret key**
5. Name it (e.g., "my-new-app") and click **Create secret key**
6. Copy the key immediately (starts with `sk-...`) — you won't see it again
7. Paste the key as `VITE_OPENAI_API_KEY` in your `.env` file

## Build

```bash
npm run build
```

The production build will be output to the `dist/` directory.
