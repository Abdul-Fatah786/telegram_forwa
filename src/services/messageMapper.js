import Message from '../models/Message.js';

export const saveMessage = async (sourceChannelId, sourceMessageId, destChannelId, destMessageId, originalText, formattedText) => {
  const entryPrice = extractEntryPrice(originalText);
  
  await Message.create({
    sourceChannelId,
    sourceMessageId,
    destChannelId,
    destMessageId,
    entryPrice,
    originalText,
    formattedText
  });
};

export const findOriginalMessage = async (sourceChannelId, replyToMessageId) => {
  return await Message.findOne({
    sourceChannelId,
    sourceMessageId: replyToMessageId
  });
};

const extractEntryPrice = (text) => {
  const match = text?.match(/(?:ENTRY\s*@?|SELL|BUY)\s*(\d+)/i);
  return match ? match[1] : null;
};