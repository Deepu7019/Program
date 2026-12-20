mkdir program-4
cd program-4

npm init -y

nano index.js

const express=require('express');
const app=express();
const PORT=3000();

app.get('/',(res,req)=>{
  res.send("jxdhxsidyfera");
});
app.listen(PORT,()=>{
   console.log(`server running ${PORT}`);
});

nano Dockerfile

FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:18-slim
WORKDIR /app
COPY --from=build /app /app
EXPOSE 3000
CMD ["node","app.js"]

npm install express

nano .gitignore
node_modules/

sudo docker build -t program-4 .
sudo docker run -d -p 3000:3000 --name prog program-4
new repo
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/kmkavyasri/Devops_program4-ps-.git
git push -u origin main

nano README.md
git add .
git commit -m "Second commit"
git branch -M main
git remote add origin https://github.com/kmkavyasri/Devops_program4-ps-.git
git push -u origin main

