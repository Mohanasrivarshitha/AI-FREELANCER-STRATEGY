# Setup Guide - AI Freelancing Strategy

Complete setup and running instructions for the AI Freelancing Strategy module.

## Prerequisites

- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- Python 3.8 or higher - [Download](https://www.python.org/downloads/)
- Exa API Key (optional - app works with mock data) - Get from [Exa AI](https://exa.ai)
- Firebase Account (optional, for production)

## Quick Start (5 Minutes)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd python-backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
# Copy env.example and add your Exa API key
# Windows:
copy env.example .env
# macOS/Linux:
cp env.example .env

# Edit .env and add your Exa API key:
# EXA_API_KEY=your-actual-exa-api-key-here

# Run the backend server
uvicorn app.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`

### 2. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd react-frontend

# Install dependencies
npm install

# Create .env file (optional, for Firebase)
# Copy the example and add your Firebase config
# Windows:
copy .env.example .env
# macOS/Linux:
cp .env.example .env

# Start the development server
npm start
```

The frontend will be available at `http://localhost:3000`

## Configuration

### Backend (.env)

```env
EXA_API_KEY=your-exa-api-key-here
```

### Frontend (.env)

```env
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-auth-domain
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-storage-bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
REACT_APP_API_BASE_URL=http://localhost:8000
```

**Note:** Firebase configuration is optional for local development. The SDK works in local mode without Firebase setup.

## Testing the Application

1. **Start the backend** (port 8000)
2. **Start the frontend** (port 3000)
3. **Open your browser** to `http://localhost:3000`
4. **Try the chat interface:**
   - Type: "I'm new, tell me about what types of product would you like me to look for you?"
   - The system will search using Exa API and generate engagement strategies

## Troubleshooting

### Backend Issues

- **Port 8000 already in use**: Change the port in the uvicorn command
- **Exa API errors**: Verify your API key is correct in `.env`
- **Module not found**: Make sure virtual environment is activated and dependencies are installed

### Frontend Issues

- **Port 3000 already in use**: React will automatically use the next available port
- **CORS errors**: Make sure backend is running and CORS is configured correctly
- **API connection errors**: Verify `REACT_APP_API_BASE_URL` matches your backend URL

## Development Tips

1. **Local Mode**: The SDK runs in local mode by default, so Firebase setup is optional
2. **Hot Reload**: Both frontend and backend support hot reload during development
3. **API Testing**: Use the backend docs at `http://localhost:8000/docs` to test endpoints
4. **Console Logs**: Check browser console and terminal for debugging information

## Production Deployment

For production deployment:

1. Set up Firebase properly
2. Configure environment variables in your hosting platform
3. Build the frontend: `npm run build`
4. Deploy backend to a Python hosting service (e.g., Railway, Render, AWS)
5. Update CORS settings in backend for your production domain

## Support

Refer to the main README.md for more information about the project structure and features.

