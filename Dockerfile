# Stage 1: Build the React application
FROM node:22-alpine AS build
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application
COPY . .

# Build the app
RUN npm run build

# Stage 2: Run the Node.js server
FROM node:22-alpine
WORKDIR /app

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm install --production

# Copy the server files
COPY server ./server

# Copy the built assets from the build stage
COPY --from=build /app/dist ./dist

# Expose the port the Express server runs on
EXPOSE 8080

# Start the server
CMD ["npm", "start"]
