# Medical Insurance Chatbot - Backend

A WebSocket-based AI chatbot for selling Personal Cancer Insurance plans, built with FastAPI, LangGraph, and OpenAI's GPT-4o model.

## Features

- **Real-time WebSocket Communication**: Bidirectional chat via WebSocket at `/chat`
- **AI-Powered Conversations**: GPT-4o model with custom sales persona instructions
- **Dynamic Premium Quotes**: Tool-based premium calculation based on age, gender, cancer type, and coverage option
- **Multi-Option Pricing**: Three coverage tiers (Option A/B/C) for Early, Major, and Advanced stages
- **Rate Limiting**: 100 connections per hour per IP address
- **CORS Support**: Configured for frontend integration
- **Comprehensive Error Handling**: Graceful disconnection and exception management

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | FastAPI |
| AI/LLM | OpenAI GPT-4o via LangChain |
| Workflow | LangGraph (stateful agent graph) |
| Data Processing | pandas, openpyxl |
| Server | Uvicorn ASGI |
| Environment | python-dotenv |

## Project Structure

```
medicalChatbot/
├── main.py              # FastAPI app, CORS, rate limiting, root endpoint
├── chatbot/
│   ├── graph.py         # LangGraph state machine setup
│   ├── tools.py         # premium_filter tool with Excel lookup
│   ├── websocket.py     # WebSocket message handler
│   └── prompt.py        # NOT USED - prompts are in main.py
├── premium.xlsx         # Premium pricing data by age, gender, cancer type, stage
├── requirements.txt     # Python dependencies
└── README.md            # This file
```

## Core Components

### 1. `main.py`
- FastAPI application entry point
- CORS middleware (allows `http://localhost:3000`)
- Rate limiting (100 connections/hour/IP)
- WebSocket endpoint at `/chat`
- Global exception handling

### 2. `chatbot/graph.py`
- LangGraph `StateGraph` with message state
- Agent node for LLM calls
- Tool node for premium calculations
- Memory checkpoint for conversation history
- Conditional routing based on tool calls

### 3. `chatbot/tools.py`
- `premium_filter` tool: Looks up premiums from `premium.xlsx`
- Input: age (specific or range), gender, cancer type, option (A/B/C)
- Output: Formatted premium details for all stages
- Age range mapping (e.g., "23" → "20-25")

### 4. `chatbot/websocket.py`
- WebSocket connection handler
- Initializes LangGraph app per connection
- Streams AI responses
- Handles disconnect commands (`quit`, `exit`, `q`)

### 5. `main.py` (Prompts)
- Full sales persona definition ("Jordan Belfort")
- Product details for "Personal Cancer Insurance"
- Objection handling rules (3-attempt limit)
- Conversation guidelines (no jargon, be conversational)
- Coverage benefits, exclusions, terms

## Installation

### Prerequisites
- Python 3.8+
- OpenAI API key
- `premium.xlsx` in project root

### Steps

1. **Clone and navigate**:
   ```bash
   cd medicalChatbot
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv myenv
   # Windows:
   myenv\Scripts\activate
   # Linux/Mac:
   source myenv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set environment variables**:
   Create `.env` file:
   ```
   OPENAI_API_KEY=sk-your-openai-api-key
   HOST=0.0.0.0
   PORT=8000
   ```

5. **Verify premium.xlsx exists**:
   Ensure `premium.xlsx` is in the `medicalChatbot` root with columns:
   - Age, Cancer_type, Stage, Gender, Option A, Option B, Option C

## Usage

### Start the server:
```bash
python main.py
```

Server runs on `http://0.0.0.0:8000` by default.

### WebSocket Connection:
Connect to `ws://localhost:8000/chat` from your frontend.

### Example WebSocket Client:
```javascript
const ws = new WebSocket('ws://localhost:8000/chat');
ws.onopen = () => ws.send('Hello');
ws.onmessage = (event) => console.log(event.data);
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Welcome message |
| `/chat` | WebSocket | Main chat endpoint |

## Premium Data Schema

The `premium.xlsx` file must contain:

| Column | Values |
|--------|--------|
| Age | 15-20, 20-25, 25-30, 30-35, 35-40, 40-45, 45-50, 50-55 |
| Gender | Male, Female |
| Cancer_type | Kidney/Lung/Throat/Skin/Thyroid/Cervical/Bone/Bladder Cancer |
| Stage | Early Stage, Major Stage, Advanced Stage |
| Option A/B/C | Premium amounts in IDR |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `OPENAI_API_KEY` | (required) | OpenAI API key |
| `HOST` | `0.0.0.0` | Server bind address |
| `PORT` | `8000` | Server port |

## Rate Limiting

- **Limit**: 100 WebSocket connections per hour per IP
- **Storage**: In-memory (`defaultdict`)
- **Reset**: Hourly
- **Error Code**: 1013 (Rate limit exceeded)

## Conversation Flow

1. **Greeting**: Bot introduces itself as "Jordan Belfort" from Medical Insurance
2. **Need Detection**: Asks questions to understand customer needs
3. **Product Pitch**: Presents Personal Cancer Insurance benefits
4. **Premium Quote**: Uses `premium_filter` tool for pricing
5. **Objection Handling**: Up to 3 attempts to address concerns
6. **Closing**: Summarizes and mentions agent follow-up

## Error Codes

| Code | Meaning |
|------|---------|
| 1000 | Normal closure |
| 1011 | Internal error |
| 1013 | Rate limit exceeded |

## License

MIT License

## Contributing

Contributions welcome! Please submit pull requests for improvements.
