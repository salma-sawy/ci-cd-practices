just use a simple express backend with one endpoint GET / return a hello world i use it to practice ci/cd 

first i ran the app locally using

npm init -y Initialize the project:

npm install express Install Express:

node index.js  Open http://localhost:3000 in your browser to see Hello World.

then i containerized the app using docker and wrote the Dockerfile

then i started practicing CI/CD

first i wrote the ci file that in each pull_request it read the repo ,build and install dependencies and ran tests and build docker image 

and wrote cd file that in each push to main branch read the repo ,log in to docker hub using repo secrets and build ,and tag and push the image to docker hub

then i used artifact so i deleted the cd file and put the two jobs in ci file with one trigger in pull_request

the first job buil-and-test made the same in first ci file but Upload Docker image as  artifact

and the second job did the same but instead of build the image again it Download Docker image artifact and Load Docker image

that is everything , have fun
