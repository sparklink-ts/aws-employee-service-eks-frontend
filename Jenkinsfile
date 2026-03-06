pipeline {
  agent any
  /*
      tools {
        maven 'maven3.6.3'
      }
*/      
    stages{
        stage('Checkout from Git Repo'){
            steps{
                checkout([$class: 'GitSCM', branches: [[name: '*/master']], extensions: [], userRemoteConfigs: [[credentialsId: 'd8a7d834-0955-4bfe-a691-25bbca4ab26b', url: 'https://sparklink-ts@github.com/sparklink-ts/aws-employee-service-ecs-frontend.git']]])
            }
        }
 /*       stage('Update DockerHub Credentials'){
              steps{
                  bat 'update-docker-hub-credentials.bat'
              }
        }
*/        
        stage('Build docker image'){
            steps{
                // Docker image name ::  sparklink-frontend
                bat 'docker build -t sparklink-frontend-v2.0.0-snapshot .'
            }
        }
        stage('Login to DockerHub'){
            steps{
                    withCredentials([string(credentialsId: 'sparklink-docker-hub-pwd', variable: 'sparklink-docker-hub-pwd')]) {
                        bat 'type sparklink-docker-hub-token.txt | docker login --username sparklinkts --password-stdin'
                  }
            }
        }
        stage('Tag docker image to the DockerHub image'){
            steps{
                    // docker image tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]
                    // docker image tag <image_name>:<tag_name>  <repository_name>/<new_image_name>:<tag_name>
                    bat 'docker image tag sparklink-frontend-v2.0.0-snapshot:latest sparklinkts/sparklink-frontend-v2.0.0-snapshot:latest'
            }
        }
        stage('Push docker hub image to the DockerHub'){
            steps{
                    // docker push <repository_name>/<new_image_name>:<tag_name>
                    bat 'docker push sparklinkts/sparklink-frontend-v2.0.0-snapshot:latest'
            }
        }
        stage('Deploy to k8s'){
            steps{
                    bat 'kubectl apply -f deploymentservice.yaml'
            }
        }


/*
        stage('Run docker image'){
            steps{
                // Docker image name ::  sparklink-frontend
                bat 'docker run --rm -p 5012:5012 --name sparklink-frontend-container sparklink-frontend-v2.0.0-snapshot'
            }
        }
*/

  }
}