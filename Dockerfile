# Build the React app
FROM node:18 as build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install -f
COPY . .
RUN npm run build

# Serve the app with Nginx
FROM nginx:1.26.2
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy SSL certificates
COPY certificates/certificate.crt /etc/nginx/ssl/certificate.crt
COPY certificates/private.key /etc/nginx/ssl/private.key
COPY certificates/ca_bundle.crt /etc/nginx/ssl/ca_bundle.crt

EXPOSE 80
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]