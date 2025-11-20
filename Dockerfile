# Multi-stage Dockerfile for Angular app
# Stage 1: build
FROM node:14-buster AS builder

WORKDIR /app

# Copy package files first to install dependencies
COPY package*.json ./

# Ensure legacy peer deps for older Angular dependencies
RUN npm config set legacy-peer-deps true
RUN npm install

# Copy the rest of the source
COPY . .

# Build the app using default environment.ts
RUN node --max_old_space_size=4096 ./node_modules/@angular/cli/bin/ng build

 # Stage 2: export build output for host access (kept before nginx final stage)
FROM alpine AS export-stage
COPY --from=builder /app/dist/apportis-app /output

# Stage 3: serve with nginx
FROM nginx:stable-alpine

# Remove default nginx content
RUN rm -rf /usr/share/nginx/html/*

# Copy nginx configuration for Angular routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built app from builder
COPY --from=builder /app/dist/apportis-app /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
