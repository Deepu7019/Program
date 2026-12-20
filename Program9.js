minikube start --driver=docker --force
kubectl get nodes

nano namespaces.yaml
apiVersion: v1
kind: Namespace
metadata:
  name: dev
---
apiVersion: v1
kind: Namespace
metadata:
  name: prod
  
nano pods.yaml
apiVersion: v1
kind: Pod
metadata:
  name: frontend-pod
  namespace: dev
  labels:
    app: frontend
    env: dev
spec:
  containers:
  - name: frontend
    image: nginx
    ports:
    - containerPort: 80
---
apiVersion: v1
kind: Pod
metadata:
  name: backend-pod
  namespace: dev
  labels:
    app: backend
    env: dev
spec:
  containers:
  - name: backend
    image: nginx
    ports:
    - containerPort: 80
---
apiVersion: v1
kind: Pod
metadata:
  name: frontend-pod
  namespace: prod
  labels:
    app: frontend
    env: prod
spec:
  containers:
  - name: frontend
    image: nginx
    ports:
    - containerPort: 80
---
apiVersion: v1
kind: Pod
metadata:
  name: backend-pod
  namespace: prod
  labels:
    app: backend
    env: prod
spec:
  containers:
  - name: backend
    image: nginx
    ports:
    - containerPort: 80
    
kubectl apply -f namespaces.yaml
kubectl apply -f pods.yaml
kubectl get pods -n dev
kubectl get pods -n prod
kubectl get pods --all-namespaces
kubectl get pods -n dev -l app=frontend
kubectl get pods -n prod -l app=backend
kubectl get pods --all-namespaces -l app=frontend
kubectl get pods --all-namespaces -l app=backend
kubectl get pods --show-labels -A
kubectl get namespaces

kubectl get pods -A -l app=frontend
kubectl get pods -A -l app=backend

kubectl label pod frontend-pod tier=web -n dev
kubectl get pods -A --show-labels
kubectl label pod frontend-pod tier=frontend -n dev --overwrite
