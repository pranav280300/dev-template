FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Use environment variable for clarity (optional)
ARG PORT=4000
ENV PORT=$PORT
EXPOSE ${PORT}

CMD [ "npm", "start" ]