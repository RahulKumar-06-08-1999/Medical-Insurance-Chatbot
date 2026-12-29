# Medical Insurance Chatbot - Full Stack

A complete AI-powered insurance sales chatbot system for Personal Cancer Insurance, featuring a FastAPI backend with GPT-4o and a React frontend with Google OAuth authentication.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-green.svg)
![Node](https://img.shields.io/badge/node-18+-green.svg)
![React](https://img.shields.io/badge/react-18-blue.svg)

## Overview

This project consists of two main components:

| Component | Description | Location |
|-----------|-------------|----------|
| **Backend** | FastAPI + LangGraph + GPT-4o sales chatbot | `medicalChatbot/` |
| **Frontend** | React + Vite + Google OAuth chat UI | `chatUI/ui_chatbot/` |

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 4001)                  │   │
│  │  - Google OAuth Authentication                           │   │
│  │  - WebSocket Client                                      │   │
│  │  - Chat Interface                                        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                  │
│                              │ WebSocket (ws://localhost:8000) │
│                              ▼                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              FastAPI Backend (Port 8000)                 │   │
│  │  - WebSocket Handler                                     │   │
│  │  - LangGraph Agent                                       │   │
│  │  - GPT-4o with Sales Persona                             │   │
│  │  - Premium Calculator Tool                               │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                  │
│                              │ API Call                         │
│                              ▼                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              OpenAI GPT-4o                               │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Features

### Backend Features
- **AI Sales Agent**: GPT-4o powered with custom sales persona ("Jordan Belfort")
- **Objection Handling**: 3-attempt rule for customer objections
- **Dynamic Pricing**: Real-time premium quotes from Excel data
- **Multi-Tier Coverage**: Options A (Premium), B (Standard), C (Basic)
- **Stage-Based Quotes**: Early, Major, Advanced stage pricing
- **Rate Limiting**: 100 connections/hour/IP
- **CORS Support**: Pre-configured for frontend integration
- **Conversation Memory**: LangGraph checkpointing for context

### Frontend Features
- **Google OAuth**: Secure authentication with Google Sign-In
- **Modern UI**: Clean, responsive chat interface
- **Real-Time Chat**: WebSocket-based messaging
- **Markdown Support**: Formatted AI responses
- **Session Management**: Persistent chat history per session
- **Letter Avatars**: Dynamic user avatars
- **Modular Components**: Separated auth, chat, sidebar components

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- OpenAI API key
- Google OAuth Client ID
- `premium.xlsx` data file

### 1. Backend Setup

```bash
cd medicalChatbot

# Create virtual environment
python -m venv myenv
myenv\Scripts\activate  # Windows
# source myenv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo OPENAI_API_KEY=sk-your-key > .env

# Start server
python main.py
```

Backend runs on `http://localhost:8000`

### 2. Frontend Setup

```bash
cd chatUI/ui_chatbot

# Install dependencies
npm install

# Create .env file
echo VITE_GOOGLE_CLIENT_ID=your-client-id > .env

# Start dev server
npm run dev
```

Frontend runs on `http://localhost:4001`

### 3. Access the Application

Open your browser to `http://localhost:4001` and sign in with Google.

## Project Structure

```
medicalChatbot/
├── medicalChatbot/
│   ├── main.py              # FastAPI app, CORS, rate limiting
│   ├── chatbot/
│   │   ├── graph.py         # LangGraph state machine
│   │   ├── tools.py         # Premium calculator tool
│   │   ├── websocket.py     # WebSocket handler
│   │   └── prompt.py        # (unused - prompts in main.py)
│   ├── premium.xlsx         # Pricing data
│   ├── requirements.txt     # Python dependencies
│   └── README.md            # Backend documentation
├── chatUI/
│   └── ui_chatbot/
│       ├── src/
│       │   ├── NebulaChatApp.jsx       # Main app component
│       │   ├── main.jsx                # Entry point
│       │   ├── components/
│       │   │   ├── auth/               # Login, OAuth, profile
│       │   │   ├── main/               # Chat interface
│       │   │   └── sidebar/            # Navigation
│       │   ├── context/                # State providers
│       │   ├── config/                 # API configs
│       │   └── styles/                 # CSS files
│       ├── package.json
│       ├── vite.config.js
│       └── README.md            # Frontend documentation
└── README.md                  # This file (common docs)
```

## Configuration

### Backend Environment Variables (.env)

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `OPENAI_API_KEY` | - | Yes | OpenAI API key |
| `HOST` | `0.0.0.0` | No | Server bind address |
| `PORT` | `8000` | No | Server port |

### Frontend Environment Variables (.env)

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `VITE_GOOGLE_CLIENT_ID` | - | Yes | Google OAuth Client ID |

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 Client ID
5. Add authorized origins: `http://localhost:4001`
6. Copy Client ID to frontend `.env`

## API Reference

### Backend Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Welcome message |
| `/chat` | WebSocket | Main chat endpoint |

### WebSocket Protocol

```javascript
// Connect
const ws = new WebSocket('ws://localhost:8000/chat');

// Send message
ws.send('I want cancer insurance');

// Receive response
ws.onmessage = (event) => {
  console.log(event.data); // AI response text
};

// Disconnect
ws.send('quit'); // or 'exit' or 'q'
```

## Premium Data Format

The `premium.xlsx` file must have these columns:

| Column | Description | Example Values |
|--------|-------------|----------------|
| Age | Age groups | 15-20, 20-25, ..., 50-55 |
| Gender | Gender | Male, Female |
| Cancer_type | Cancer type | Kidney Cancer, Lung Cancer, etc. |
| Stage | Cancer stage | Early Stage, Major Stage, Advanced Stage |
| Option A | Premium plan | IDR amounts |
| Option B | Standard plan | IDR amounts |
| Option C | Basic plan | IDR amounts |

## Conversation Flow

1. **Connection**: User connects via WebSocket
2. **Greeting**: Bot introduces itself with persona
3. **Need Discovery**: Bot asks questions to understand needs
4. **Product Presentation**: Bot explains cancer insurance benefits
5. **Premium Quote**: Bot fetches pricing via tool call
6. **Objection Handling**: Bot addresses concerns (up to 3 attempts)
7. **Closing**: Bot summarizes and mentions agent follow-up

## Technologies Used

### Backend
- FastAPI - Web framework
- LangGraph - Agent workflow
- LangChain - LLM orchestration
- OpenAI GPT-4o - AI model
- pandas - Data processing
- openpyxl - Excel handling
- Uvicorn - ASGI server

### Frontend
- React 18 - UI framework
- Vite - Build tool
- Google OAuth - Authentication
- WebSocket - Real-time communication
- React Markdown - Response formatting
- JWT Decode - Token handling

## Development

### Running in Development

```bash
# Terminal 1 - Backend
cd medicalChatbot/medicalChatbot
python main.py

# Terminal 2 - Frontend
cd chatUI/ui_chatbot
npm run dev
```

### Building for Production

```bash
# Frontend build
cd chatUI/ui_chatbot
npm run build

# Backend (no build needed, runs directly)
cd medicalChatbot/medicalChatbot
python main.py
```

## Troubleshooting

### Backend Issues

| Problem | Solution |
|---------|----------|
| `OPENAI_API_KEY` error | Check `.env` file exists and key is valid |
| WebSocket disconnects | Check firewall, ensure port 8000 is open |
| `premium.xlsx` not found | Verify file is in `medicalChatbot/` root |
| CORS errors | Update `allow_origins` in `main.py` |

### Frontend Issues

| Problem | Solution |
|---------|----------|
| Google login fails | Verify Client ID and authorized origins |
| WebSocket connection failed | Ensure backend is running on port 8000 |
| Blank screen | Check browser console for errors |
| Build fails | Run `npm install` to update dependencies |

## License

MIT License - See LICENSE file for details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## Support

For issues and questions:
- Backend: See `medicalChatbot/README.md`
- Frontend: See `chatUI/ui_chatbot/README.md`

[More applied AI projects by Rahul Kumar](https://github.com/RahulKumar-06-08-1999#trace-an-api-request)
