# Next AI Assistant

An AI-powered writing assistant built with **Next.js, TypeScript, Tailwind CSS, and Google Gemini API**. This application helps users transform rough text into clear, polished writing using different writing tones.

## Links
https://ai-assistant-nextjs-one.vercel.app/

## Features

- **AI Text Improvement** – Improve text using AI.
- **Multiple Writing Tones** – Professional, Friendly, and Concise.
- **AI Integration** – Integrates Google Gemini API.
- **Copy to Clipboard** – Copy AI-generated content easily.
- **Responsive UI** – Responsive interface for desktop and mobile devices.
- **Input Validation** – Validates text input and character limits.
- **Loading States** – Provides feedback while AI generates content.
- **Error Handling** – Handles API errors and invalid requests.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Google Gemini API

## How It Works

1. Enter text that needs improvement.
2. Select a writing tone.
3. Click the **Improve Text** button.
4. The application sends the request to a Next.js API Route Handler.
5. The API communicates with Google Gemini.
6. The AI-generated text is displayed.
7. Copy the improved text to use anywhere.

## Application Architecture

```text
User Interface
     |
     v
Next.js Client Component
     |
     v
Next.js API Route Handler
/app/api/improve/route.ts
     |
     v
Google Gemini API
     |
     v
AI Generated Response
     |
     v
User Interface
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd AI-assistant-nextjs 
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API Key

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

### 5. Start the development server

```bash
npm run dev
```

## Why Next.js?

Next.js allows the application to combine frontend UI and backend API functionality within a single project.

- API Route Handlers allow server-side API integration.
- API keys can be kept secure on the server.
- App Router provides a structured application architecture.
- TypeScript improves maintainability and type safety.

## Security

- API keys are stored in server-side environment variables.
- AI API requests are handled through Next.js Route Handlers.
- API keys are not exposed in client-side code.