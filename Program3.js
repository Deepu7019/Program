mkdir program-3
cd program-3

nano Dockerfile

FROM python:latest
WORKDIR /app
COPY requirement.txt .
RUN pip install --no-cache-dir -r requirement.txt 
COPY . .
EXPOSE 5000
CMD ["python","app.py"]


 nano app.py
 
 from flask import Flask
app=Flask(__name__)
@app.route("/")
def home():
   return  "helloo form nkdwefiw" 
if __name__ == '__main__':
   app.run(host="0.0.0.0",port=5000)

nano requirement.txt

Flask==2.3.3

sudo docker build -t program-3 .
sudo docker run -d -p 5000:5000 --name kavya program-3
