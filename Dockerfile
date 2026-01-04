# Use Node.js 18 (LTS)
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
# Using python/make/g++ for native modules like better-sqlite3 if needed
RUN apk add --no-cache python3 make g++ && \
    npm install && \
    apk del python3 make g++

# Copy app source
COPY . .

# Create volume directory for SQLite
RUN mkdir -p /data
# You might need to adjust database.js to point to /data/portfolio.db via ENV var
# But for simple usage, we keep it in root or symlink it. 
# Best practice: use ENV variable globally.

# Expose port
EXPOSE 3000

# Start command
CMD ["npm", "start"]
