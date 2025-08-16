pipeline {
    agent any

    environment {
        REPO_URL = 'https://github.com/Login360-HR/crm_ui.git' // Replace with your repo URL
        IMAGE_NAME = 'crm-ui'                              // Docker image name
    }

    stages {
        stage('Clone Repository') {
             steps {
                git branch: 'main',
                    credentialsId: '20de9677-c9f2-4424-ab1d-9b625ca1f9d1', // Use the ID of the PAT-based credentials
                    url: 'https://github.com/Login360-HR/crm_ui.git'
            }
        }

        stage('Build App') {
            steps {
                sh 'npm install -f'
                sh 'npm ci -f'
                sh 'npm run build'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                docker build -t ${IMAGE_NAME}:latest .
                '''
            }
        }

        stage('Run Docker Container') {
            steps {
                sh '''
                docker stop ${IMAGE_NAME} || true
                docker rm ${IMAGE_NAME} || true
                docker run -d --name ${IMAGE_NAME} -p 80:80 -p 443:443 ${IMAGE_NAME}:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment successful!'
        }
        failure {
            echo 'Deployment failed!'
        }
    }
}
