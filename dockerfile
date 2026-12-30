# Use official Node.js image for build
FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npm run build

# Use nginx to serve the built static files
FROM nginx:alpine

# The site is built for /portfolio/ (see "base" in vite.config.js),
# so the files have to be served from that path.
COPY --from=builder /app/dist /usr/share/nginx/html/portfolio

# Redirects / to /portfolio/
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
