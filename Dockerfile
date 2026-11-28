FROM node:22-alpine AS build
WORKDIR /app

ARG VITE_GITHUB_REPO=tapiaCode/mymoney-web
ARG VITE_APK_ASSET_NAME=mymoney.apk
ENV VITE_GITHUB_REPO=$VITE_GITHUB_REPO
ENV VITE_APK_ASSET_NAME=$VITE_APK_ASSET_NAME

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
EXPOSE 80 443
