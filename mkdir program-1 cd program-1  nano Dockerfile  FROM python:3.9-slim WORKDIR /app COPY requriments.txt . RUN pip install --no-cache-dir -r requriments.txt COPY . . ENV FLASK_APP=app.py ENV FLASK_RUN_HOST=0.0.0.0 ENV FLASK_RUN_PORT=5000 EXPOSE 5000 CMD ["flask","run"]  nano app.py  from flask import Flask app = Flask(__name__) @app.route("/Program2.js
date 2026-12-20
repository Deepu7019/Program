PROGRAM 2

npm init -y
npm install express 

#DOCKERFILE
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .


FROM node:20-alpine AS production

WORKDIR /app

COPY --from=builder /app/package.json ./
COPY --from=builder /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src

EXPOSE 3001

CMD ["node", "src/index.js"]


#SRC/INDEX.JS                                             
const express=require('express');
const app=express();
const PORT=3001;

app.get('/',(req,res) => {
res.send('Hello from Vruttika node');
});

app.listen(PORT,() => {
console.log('Server running at port 3001');
});


docker build -t prog2 .
docker run -d -p 3001:3001 prog2
