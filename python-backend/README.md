# Python Backend - AI Freelancing Strategy

FastAPI backend for the AI Freelancing Strategy module with Exa API integration.

## Setup

1. **Create a virtual environment:**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Exa API key:
   ```
   EXA_API_KEY=your-exa-api-key-here
   ```

4. **Run the server:**
```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### POST `/api/chat`
Process chat messages and generate engagement strategies.

**Request:**
```json
{
  "message": "I'm new, tell me about what types of product would you like me to look for you?",
  "projectTopic": "moisturizers for dry skin"
}
```

**Response:**
```json
{
  "response": "Perfect! I found several active customers...",
  "strategies": [
    {
      "title": "Buyers actively comparing products...",
      "postsCount": 7,
      "opportunity": "Preview product comparison...",
      "organicTraffic": "Clicks per post expected..."
    }
  ],
  "projectTopic": "moisturizers for dry skin"
}
```

### GET `/api/strategies/{topic}`
Get engagement strategies for a specific topic.

## Features

- Exa API integration for intelligent content search
- Automatic strategy generation from search results
- CORS enabled for frontend integration
- Error handling and logging

## Development

The backend runs in development mode with auto-reload enabled. Make sure to set your Exa API key in the `.env` file.

