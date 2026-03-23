# Stage 1: Build the React Application
FROM node:18-alpine as build

WORKDIR /app

# Copy dependency graphs
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy all source code and build the app
COPY . .
RUN npm run build

# Stage 2: Serve the App using Nginx
FROM nginx:alpine

# Copy the built assets from the previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy a custom nginx configuration if needed (optional), but default is fine for a basic SPA without subrouting issues 
# Expose port 80 to the outside world
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
