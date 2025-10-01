# FROM node:20-alpine

# WORKDIR /app
# # COPY package.json package-lock.json ./
# # RUN npm ci --production
# COPY package*.json ./
# RUN npm install


# # copy prisma files and source
# COPY prisma ./prisma
# COPY src ./src
# COPY .env ./

# # generate prisma client
# RUN npx prisma generate

# EXPOSE 4000
# CMD ["node", "src/index.js"]

FROM node:20-bullseye
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npx prisma generate

CMD ["npm", "start"]
