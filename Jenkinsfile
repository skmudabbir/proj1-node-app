pipeline {
  agent any
  environment {
    IMAGE_NAME = 'proj1-node-app'
    IMAGE_TAG  = 'v1.0'
    DOCKER_HOST = 'tcp://host.docker.internal:2375'
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Build Docker') {
      steps {
        sh 'docker version'
        sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
      }
    }
    stage('Deploy to Local K8s') {
      steps {
        // ensure kubeconfig is available in JENKINS_HOME/.kube
        sh 'kubectl version --client'
        sh 'kubectl apply -f k8s/k8s-deployment.yaml'
        sh 'kubectl apply -f k8s/k8s-service.yaml'
        sh 'kubectl rollout status deployment/node-app-deployment'
      }
    }
  }
  post {
    success { echo 'Pipeline completed successfully!' }
    failure { echo 'Pipeline failed. Check console log.' }
  }
}
