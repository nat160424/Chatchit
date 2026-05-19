# ChatChit

ChatChit is a secure, end-to-end encrypted messaging application featuring a Go (Gin) backend and a React frontend.

<img src="./assets/images/chat_screen.png" alt="ChatChit Screenshot" width="600">

## Overview

ChatChit provides encrypted real-time messaging with a polished interface and secure session handling.

- Client-side encryption ensures messages are encrypted before leaving the browser.
- Real-time delivery via WebSocket.
- JWT-based authentication with HttpOnly cookies.
- Message deletion allowed only by the sender within a 10-minute window.
- Responsive design with light and dark theme support.

## Key Features

- 🔐 End-to-end encryption for chat messages
- 💬 Live messaging powered by WebSocket
- 🛡️ Secure JWT authentication and session management
- 🗑️ Instant message deletion within 10 minutes
- 📱 Responsive mobile-first user interface

## Technology Stack

- Backend: Go, Gin, GORM, MySQL, WebSocket, JWT
- Frontend: React 18, Tailwind CSS, Axios
- Encryption: RSA / AES using node-forge and crypto-js

## Requirements

- Go 1.23 or higher
- Node.js 16 or higher
- MySQL or Docker

## Quick Start

### 1. Start the database

```bash
cd backend
docker compose up -d
```

### 2. Run the backend

```bash
cd backend
copy .env.example .env
# Update .env values for your environment
go run ./cmd/server/main.go
```

Default API endpoint: `http://localhost:8089`

### 3. Run the frontend

```bash
cd frontend
npm install
```

If you need a custom API endpoint, create a `.env` file:

```env
REACT_APP_API_URL=http://localhost:8089
```

Then start the application:

```bash
npm start
```

Open the browser at `http://localhost:3000`

## Project Structure

```
ChatChit/
├── backend/                 # Go backend
│   ├── cmd/server/          # Backend entry point
│   ├── internal/            # Business logic, delivery, infra, domain
│   └── docker-compose.yml   # MySQL and service configuration
└── frontend/                # React frontend
    ├── public/
    ├── src/
    │   ├── components/      # Reusable UI components
    │   ├── context/         # React context state
    │   ├── pages/           # Page components
    │   ├── services/        # API client
    │   └── utils/           # Crypto and helper utilities
    └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and set authentication cookie |
| POST | `/api/auth/logout` | Logout and clear session |
| POST | `/api/chat/send-message` | Send an encrypted message |
| GET | `/api/chat/history/:userID` | Fetch chat history with a user |
| DELETE | `/api/chat/message/:messageID` | Delete a message |
| DELETE | `/api/chat/conversation/:conversationID` | Delete a conversation |

## Notes

- Messages can only be deleted within 10 minutes after they are sent.
- The frontend sends requests with `withCredentials: true` to include JWT cookies.
- User private keys are encrypted and only decrypted for the current session.

## Production Build

```bash
cd backend && go build -o bin/server ./cmd/server/main.go
cd frontend && npm run build
```

## Single README File

This document is the primary project README. The redundant frontend README file has been removed to keep documentation centralized.

## License

This project is intended for personal learning and customization.
