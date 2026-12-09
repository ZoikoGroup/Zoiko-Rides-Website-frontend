// Node-container deploy for Zoiko Rides (Rykko assistant API runs in the app).
// Builds the image on Jenkins, ships it to website-vm and (re)starts the container.
pipeline {
  agent any

  options {
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '5'))
    timeout(time: 45, unit: 'MINUTES')
  }

  environment {
    APP  = 'zoiko-rides-frontend'
    HOST = 'deploy@34.67.225.106'
  }

  stages {
    stage('Build image') {
      steps {
        sh 'docker build -t ${APP}:latest .'
      }
    }

    stage('Deploy') {
      when { anyOf { branch 'main'; branch 'master' } }
      steps {
        sshagent(['web-vm-key']) {
          sh '''
            set -e
            docker save ${APP}:latest | gzip | ssh -o StrictHostKeyChecking=no ${HOST} 'gunzip | docker load'
            ssh -o StrictHostKeyChecking=no ${HOST} "
              set -e
              docker rm -f ${APP} 2>/dev/null || true
              docker run -d --name ${APP} --restart unless-stopped \
                --network web \
                --env-file /srv/env/${APP}.env \
                ${APP}:latest
              docker image prune -f
            "
          '''
        }
      }
    }
  }
}
