export const formatSignal = (text) => {
  if (!text) return null;

  // Remove "ENTRY" and "@", normalize spaces after SL/TP
  let formatted = text
    .replace(/ENTRY\s*/gi, '')
    .replace(/@/g, '')
    .replace(/SL:\s*/gi, 'SL: ')
    .replace(/TP1:\s*/gi, 'TP1: ')
    .replace(/TP2:\s*/gi, 'TP2: ')
    .replace(/TP3:\s*/gi, 'TP3: ')
    .replace(/\s+/g, ' ')
    .trim();

  return formatted;
};

export const needsFormatting = (text) => {
  return /NAS100|US30/i.test(text) && /(SELL|BUY)/i.test(text);
};