# Multi-stage Dockerfile for Branch CS Messaging App

# Stage 1: Build Frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Setup Backend and Serve
FROM node:18-alpine
WORKDIR /app

# Install backend dependencies
COPY package*.json ./
RUN npm install --production

# Copy backend code
COPY server/ ./server/
COPY GeneralistRails_Project_MessageData.csv ./

# Copy built frontend
COPY --from=frontend-build /app/client/dist ./client/dist

# Expose ports
EXPOSE 5000

# Start the application
CMD ["node", "server/index.js"]


