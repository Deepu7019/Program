mkdir program-1
cd program-1

nano Dockerfile

FROM python:3.9-slim
WORKDIR /app
COPY requriments.txt .
RUN pip install --no-cache-dir -r requriments.txt
COPY . .
ENV FLASK_APP=app.py
ENV FLASK_RUN_HOST=0.0.0.0
ENV FLASK_RUN_PORT=5000
EXPOSE 5000
CMD ["flask","run"]

nano app.py

from flask import Flask
app = Flask(__name__)
@app.route("/")
def hello():
   return "HELOO KAYA"
if __name__ == "__main__":
   app.run(host="0.0.0.0",port=5000)

nano requriments.txt

flask

sudo docker build -t program-1 .

sudo docker run -d -p 5000:5000 --name flask-container program-1

else 

docker login

docker pull python:3.9-slim
then u build and run 
