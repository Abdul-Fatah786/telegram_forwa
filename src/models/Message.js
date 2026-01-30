import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sourceChannelId: String,
  sourceMessageId: Number,
  destChannelId: String,
  destMessageId: Number,
  entryPrice: String,
  originalText: String,
  formattedText: String,
  timestamp: { type: Date, default: Date.now }
});

messageSchema.index({ sourceChannelId: 1, sourceMessageId: 1 });

export default mongoose.model('Message', messageSchema);