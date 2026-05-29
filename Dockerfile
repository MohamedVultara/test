# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG SUPABASE_URL
ARG SUPABASE_KEY
ARG GOOGLE_MAPS_API_KEY

RUN if [ -n "$SUPABASE_URL" ]; then \
      echo "export const environment = { production: true, supabaseUrl: '$SUPABASE_URL', supabaseKey: '$SUPABASE_KEY', googleMapsApiKey: '$GOOGLE_MAPS_API_KEY' };" > src/environments/environment.prod.ts; \
    fi

RUN npm run build -- --configuration production

# Runtime stage
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/wasla/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
