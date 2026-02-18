# Base image
FROM ubuntu

# install NodeJs in machine
RUN apt-get update
RUN apt install -y curl
RUN curl -sL https://deb.nodesource.com/setup_20.x -o /tmp/nodesource_setup.sh
RUN bash /tmp/nodesource_setup.sh
RUN apt install -y nodejs

#copy these file in the machine
COPY index.js /home/user/app/index.js
COPY package-lock.json /home/user/app/package-lock.json
COPY package.json /home/user/app/package.json


WORKDIR /home/user/app/
RUN npm install