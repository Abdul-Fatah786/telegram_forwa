import Queue from 'bull';
import Redis from 'ioredis';

// Redis connection with retry logic
const createRedisClient = () => {
  const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
  
  return new Redis(redisUrl, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    retryStrategy: (times) => {
      // Stop retrying after 10 attempts in development
      if (times > 10 && !process.env.REDIS_URL) {
        console.error('⚠️ Redis not available. Set REDIS_URL or deploy to production.');
        return null;
      }
      const delay = Math.min(times * 50, 2000);
      return delay;
    },
    reconnectOnError: (err) => {
      // Only log in production
      if (process.env.REDIS_URL) {
        console.error('Redis connection error:', err.message);
      }
      return true;
    }
  });
};

// Create Bull queue with Redis client
export const messageQueue = new Queue('messages', {
  redis: createRedisClient()
});

// Handle queue errors
messageQueue.on('error', (error) => {
  console.error('Queue error:', error);
});

messageQueue.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

messageQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

// Process messages
messageQueue.process(async (job) => {
  const { processor, data } = job.data;
  await processor(data);
});

export const addToQueue = async (processor, data) => {
  try {
    await messageQueue.add({ processor, data }, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
      removeOnComplete: 100,
      removeOnFail: 50
    });
  } catch (error) {
    console.error('Failed to add job to queue:', error);
    throw error;
  }
};