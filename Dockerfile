
FROM node:22-alpine

# base image
FROM node:22-alpine

# Create Work Directory In Image
WORKDIR /usr/src/app

# Copy packages file and put in cotainer root dir
COPY package*.json pnpm-lock.yaml ./
# RUN COMMAND
RUN npm i -g pnpm && pnpm install

# Copy rest of all files
COPY . .

# Generate Prisma Client (Crucial!)
RUN npx prisma generate

# Build the NestJS app
RUN pnpm run build

# CMD ["sh", "-c", "pnpm prisma migrate deploy && pnpm run start:prod"]
CMD ["sh", "-c", "pnpm prisma migrate deploy && node dist/src/main.js"]
