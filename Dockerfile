# Step 5 Fix: Using a more secure, updated Alpine image
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 443
CMD ["node", "index.js"]