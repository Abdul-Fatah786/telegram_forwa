import { formatSignal, needsFormatting } from './formatter.js';
import { rephrase, needsRephrasing } from './rephraser.js';
import { saveMessage, findOriginalMessage } from './messageMapper.js';

export const processMessage = async (ctx, bot, sourceChannelId, destChannelId) => {
  const msg = ctx.message;
  let finalText = msg.text;
  let originalMsg = null;

  // Handle reply to previous message
  if (msg.reply_to_message) {
    originalMsg = await findOriginalMessage(sourceChannelId, msg.reply_to_message.message_id);
    
    if (originalMsg && needsRephrasing(finalText)) {
      finalText = await rephrase(finalText, originalMsg.entryPrice);
    }
  }

  // Format signal if needed
  if (needsFormatting(finalText)) {
    finalText = formatSignal(finalText);
  }

  // Send to destination
  const sentMsg = await bot.telegram.sendMessage(destChannelId, finalText, {
    reply_to_message_id: originalMsg?.destMessageId
  });

  // Save mapping
  await saveMessage(
    sourceChannelId,
    msg.message_id,
    destChannelId,
    sentMsg.message_id,
    msg.text,
    finalText
  );
};