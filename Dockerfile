FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN MONGODB_URI=mongodb://localhost:27017/dummy npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Install production deps first — bootstrap.mjs needs bcryptjs + mongodb at runtime
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Overlay standalone on top (merges node_modules, adds Next.js runtime)
COPY --from=builder /app/.next/standalone ./
# Static assets
COPY --from=builder /app/.next/static ./.next/static
# Public folder
COPY --from=builder /app/public ./public
# Bootstrap script
COPY --from=builder /app/scripts ./scripts
# Entrypoint
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "server.js"]
