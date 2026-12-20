minikube delete --all --purge
minikube start --driver=docker --force
minikube status

nano nginx-deployment.yaml
apiVersion: apps/v1
kind: Deployment

metadata:
  name: nginx-deployment

spec:
  replicas: 2
  selector:
    matchLabels:
      app: nginx

  template:
    metadata:
      labels:
        app: nginx

    spec:
      containers:
        - name: nginx
          image: nginx:latest
          ports:
            - containerPort: 80

kubectl apply -f nginx-deployment.yaml
kubectl get deployments
kubectl get pods
kubectl expose deployment nginx-deployment --type=NodePort --port=80
kubectl get service
minikube service nginx-deployment
