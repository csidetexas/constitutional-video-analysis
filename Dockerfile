FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY client/package*.json ./client/

# Install dependencies
RUN npm install && cd client && npm install && cd ..

# Copy application code
COPY . .

# Build React app
RUN cd client && npm run build && cd ..

# Expose port
EXPOSE 5000

# Start server
CMD ["npm", "start"]
