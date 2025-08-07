pipeline{
    agent any

    stages{
        stage('Build') {
            steps {
                echo 'Building...'
                sh 'npm install'
            }
            steps {
                echo 'Archiving game files...'
                archiveArtifacts artifacts: 'index.html', followSymlinks: false
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                // Add deployment steps here
                sshagent(credentials: ['vm-deploy-key']) {
                    // Replace with your VM's user, IP, and path
                    sh 'scp -o StrictHostKeyChecking=no index.html your_username@your_vm_ip:/var/www/html/'

            }
        }
    }
}
    post {
        always {
            echo 'Cleaning up...'
            //sh 'rm -rf node_modules'
        }
        success {
            echo 'Build and deployment successful!'
        }
        failure {
            echo 'Build or deployment failed.'
        }
    }
}