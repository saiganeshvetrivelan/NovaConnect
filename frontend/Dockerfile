FROM node:22-alpine

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy application source
COPY . .

# Build Next.js application
ARG API_ORIGIN
ARG AI_ORIGIN
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
