# Use Node.js LTS version
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Expose port (optional, for health checks)
EXPOSE 3000

# Run the bot
CMD ["node", "src/index.js"]
