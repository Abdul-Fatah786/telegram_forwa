// Development fallback - processes messages directly without Redis
// Use this when testing locally without Redis

export const messageQueue = {
  isReady: async () => true,
  close: async () => {},
  on: () => {}
};

export const addToQueue = async (processor, data) => {
  console.log('⚠️ Running in dev mode without Redis - processing directly');
  try {
    await processor(data);
  } catch (error) {
    console.error('Failed to process message:', error);
    throw error;
  }
};
