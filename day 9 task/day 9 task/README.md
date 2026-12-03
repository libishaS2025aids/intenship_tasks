# ChatNova – ChatGPT-like AI Chatbot

A beginner-friendly full-stack chatbot built with React, Tailwind CSS, Node.js, Express, and Google Gemini.

## 1. Requirements
- Node.js 20 or later
- VS Code
- A Google Gemini API key from https://aistudio.google.com/app/apikey
- Internet connection

## 2. Open the project
Extract this ZIP, open the `ChatGPT_Like_AI_Chatbot` folder in VS Code, then open the terminal in that folder.

## 3. Install dependencies
Run these commands:

```bash
npm install
npm install --prefix client
npm install --prefix server
```

## 4. Add your Gemini API key
Open `server/.env.example`, make a copy named `.env` in the same `server` folder, and add your key:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=5000
CLIENT_URL=http://localhost:5173
```

Do not put the key in the React `client` folder. Never commit `.env` to GitHub.

## 5. Start the application
From the project root:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend health check: http://localhost:5000/api/health

## 6. Test the chatbot
Type a question and press Enter or click Send. Shift + Enter adds a new line.
The backend validates messages, applies rate limiting, sends the message to Gemini, and returns the answer.

## Folder guide

```text
ChatGPT_Like_AI_Chatbot/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Chat UI components
│   │   ├── context/        # Shared theme state with useContext
│   │   ├── services/       # Backend API request
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/                 # Express + Gemini backend
    ├── config/gemini.js
    ├── routes/aiRoutes.js
    ├── middleware/errorHandler.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## API details

### `POST /api/ai/chat`
Request:
```json
{ "message": "Explain React in simple words." }
```

Success response:
```json
{ "reply": "React is a JavaScript library..." }
```

Possible errors:
- `400`: message missing or invalid
- `429`: too many requests
- `500`: Gemini/server error

## Features included
- ChatGPT-inspired responsive dark interface
- Light/dark mode using React Context and `useContext`
- Chat messages displayed as conversation bubbles
- Loading indicator while Gemini responds
- Empty-message and message-length validation
- Backend error handling
- Express rate limiting
- Gemini key stored only in backend `.env`
- Vite proxy connects React to Express

## Push to GitHub

1. Create a new empty repository on GitHub.
2. In VS Code terminal, make sure you are in the project root.
3. Run:

```bash
git init
git add .
git commit -m "Build ChatNova AI chatbot"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the URL with your own GitHub repository URL. Check that `.env` is not listed by `git status` before pushing.

## Beginner learning map
- `useState`: stores messages, input text, and loading state.
- `useContext`: shares dark/light theme across components.
- `fetch`: sends the chat message from React to Express.
- `express.Router`: organizes the `/api/ai/chat` endpoint.
- `express-rate-limit`: limits repeated requests.
- `@google/genai`: sends the prompt to Gemini.
- `try/catch`: handles API errors safely.
