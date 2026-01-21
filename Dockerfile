
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build || true

EXPOSE 5173

CMD ["npm", "run", "dev"]
