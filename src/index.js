import { Telegraf } from 'telegraf';
import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions/index.js';
import { connectDB } from './config/database.js';
import { processMessage } from './services/forwarder.js';
import { addToQueue, messageQueue } from './utils/queue.js';
import dotenv from 'dotenv';

dotenv.config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const sourceChannels = process.env.SOURCE_CHANNELS.split(',');
const destChannels = process.env.DESTINATION_CHANNELS.split(',');

const startUserClient = async () => {
  const client = new TelegramClient(
    new StringSession(process.env.TELEGRAM_SESSION_STRING),
    parseInt(process.env.TELEGRAM_API_ID),
    process.env.TELEGRAM_API_HASH,
    { connectionRetries: 5 }
  );

  await client.connect();

  client.addEventHandler(async (event) => {
    const msg = event.message;
    if (!msg?.text) return;

    const chatId = msg.peerId?.channelId?.toString();
    if (!sourceChannels.includes(`-100${chatId}`)) return;

    const destChannel = destChannels[sourceChannels.indexOf(`-100${chatId}`)];

    await addToQueue(processMessage, {
      ctx: { message: msg },
      bot,
      sourceChannelId: `-100${chatId}`,
      destChannelId: destChannel
    });
  });

  console.log('User client listening...');
};

// Graceful shutdown handler
const gracefulShutdown = async (signal) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);
  
  try {
    // Close queue
    await messageQueue.close();
    console.log('Queue closed');
    
    // Stop bot
    bot.stop(signal);
    console.log('Bot stopped');
    
    process.exit(0);
  } catch (error) {
    console.error('Error during shutdown:', error);
    process.exit(1);
  }
};

(async () => {
  try {
    console.log('Starting Telegram Forwarder...');
    
    // Wait for Redis to be ready
    await messageQueue.isReady();
    console.log('Redis connected');
    
    // Connect to MongoDB
    await connectDB();
    
    // Start user client
    await startUserClient();
    
    // Launch bot
    await bot.launch();
    console.log('✓ Bot started successfully');
  } catch (error) {
    console.error('Failed to start bot:', error);
    process.exit(1);
  }
})();

process.once('SIGINT', () => gracefulShutdown('SIGINT'));
process.once('SIGTERM', () => gracefulShutdown('SIGTERM'));