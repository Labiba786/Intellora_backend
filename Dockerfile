# Use official Node.js image
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the entire src folder
COPY src/ ./src

# Expose the port your app runs on
EXPOSE 3000

# Start the server
CMD ["node", "src/server.js"]