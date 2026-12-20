nano Dockerfile

FROM jenkins/jenkins:lts
USER root
RUN apt-get update && apt-get install -y docker.io
USER jenkins

nano docker-compose.yml

version: '3.8'
services:
  jenkins:
    build: .
    image: program5-jenkins:latest
    container_name: jenkins-ci

    ports:
      - "8080:8080"
      - "50000:50000"

    volumes:
      - jenkins_home:/var/jenkins_home
      - /var/run/docker.sock:/var/run/docker.sock

volumes:
  jenkins_home:
  
sudo docker compose build
docker compose up -d
sudo docker exec jenkins-ci cat /var/jenkins_home/secrets/initialAdminPassword
