# Telegram Forwarder Bot

A Telegram bot that forwards messages between channels with AI-powered rephrasing capabilities.

## Features

- Forward messages from source channels to destination channels
- AI-powered message rephrasing using OpenAI
- Redis-based message queue for reliable processing
- MongoDB for message tracking and mapping
- Docker support for easy deployment

## Prerequisites

- Node.js 18+ 
- Redis server
- MongoDB database
- Telegram API credentials
- OpenAI API key

## Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required variables:
- `TELEGRAM_API_ID` - Your Telegram API ID
- `TELEGRAM_API_HASH` - Your Telegram API Hash
- `TELEGRAM_SESSION_STRING` - Telegram session string
- `TELEGRAM_BOT_TOKEN` - Your bot token from @BotFather
- `SOURCE_CHANNELS` - Comma-separated source channel IDs
- `DESTINATION_CHANNELS` - Comma-separated destination channel IDs
- `OPENAI_API_KEY` - Your OpenAI API key
- `MONGODB_URI` - MongoDB connection string
- `REDIS_URL` - Redis connection URL

## Installation

```bash
npm install
```

## Running Locally

### With Docker Compose (Recommended)

```bash
docker-compose up -d
```

### Without Docker

Make sure Redis is running, then:

```bash
npm start
```

## Deployment on Coolify

1. Push your code to a Git repository
2. In Coolify, create a new application
3. Select your repository
4. Coolify will auto-detect the Dockerfile
5. Add a Redis service in Coolify
6. Set environment variables in Coolify dashboard
7. Deploy!

### Important Coolify Configuration

- **Redis Service**: Add a Redis service and Coolify will automatically set `REDIS_URL`
- **Environment Variables**: Set all required env vars in Coolify dashboard
- **Persistent Storage**: Not required (stateless app)

## Project Structure

```
src/
├── config/          # Configuration files
├── models/          # MongoDB models
├── services/        # Business logic
└── utils/           # Utility functions
```

## License

ISC
