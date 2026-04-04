# Nebula CancerCare Chat Application

A modern React-based chatbot application for cancer care insurance assistance, built with Vite and Google OAuth integration.

## Project Structure

```
ui_chatbot/
├── index.html                          # Main HTML entry point
├── package.json                        # Dependencies and scripts
├── vite.config.js                      # Vite configuration
├── src/
│   ├── main.jsx                        # Application entry point
│   ├── NebulaChatApp.jsx               # Main app component
│   ├── assets/
│   │   └── assets.js                   # Asset imports
│   ├── components/
│   │   ├── auth/
│   │   │   ├── GoogleSignInButton.jsx  # Google OAuth login button
│   │   │   ├── WelcomePage.jsx         # Login/welcome page
│   │   │   ├── UserProfilePanel.jsx    # User profile dropdown
│   │   │   └── AuthStyles.css          # Auth component styles
│   │   ├── main/
│   │   │   ├── QuantumChatInterface.jsx # Main chat interface
│   │   │   └── QuantumChatStyles.css   # Chat interface styles
│   │   └── sidebar/
│   │       ├── SidebarNavigation.jsx   # Sidebar navigation
│   │       └── SidebarNavStyles.css    # Sidebar styles
│   ├── config/
│   │   └── Gemini.js                   # Google Gemini AI configuration
│   ├── context/
│   │   ├── ChatState.jsx               # Chat context provider
│   │   ├── AuthenticationState.jsx     # Auth context provider
│   │   └── SocketConnectionState.jsx   # WebSocket context provider
│   └── styles/
│       └── NebulaBaseStyles.css        # Global base styles
```

### CSS Class Prefixes

- **Global styles**: `nebula-*`
- **Main chat**: `quantum-*`
- **Sidebar**: `sidebar-nav-*`
- **Auth components**: `auth-*`

## Features

- **Google OAuth Authentication**: Secure sign-in with Google
- **WebSocket Integration**: Real-time communication with backend
- **Gemini AI Integration**: AI-powered responses for cancer insurance queries
- **Responsive Design**: Mobile-friendly interface
- **Letter Avatar**: Fallback avatar with dynamic colors

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn
- Backend WebSocket server running on `ws://127.0.0.1:8000/chat`

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - Create a `.env` file in the root directory
   - Add your Google Client ID:
     ```
     VITE_GOOGLE_CLIENT_ID=your-google-client-id
     ```

3. Update the Gemini API key in `src/config/Gemini.js`:
   ```javascript
   const API_KEY = "your-api-key";
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:4001`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Google OAuth** - Authentication
- **Google Gemini AI** - AI responses
- **WebSocket** - Real-time communication
- **JWT Decode** - Token handling

## Backend Requirements

The application expects a WebSocket server at `ws://127.0.0.1:8000/chat` that:
- Accepts text messages
- Returns AI-generated responses about cancer insurance

## License

MIT
