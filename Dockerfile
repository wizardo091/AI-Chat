FROM node:20.12.2

# The enviroment variable ensures that the python output is set straight

# create root directory for our project in the container
RUN mkdir /autoppia_chat_react-docker

# Set the working directory to /music_service
WORKDIR /autoppia_chat_react-docker

# Copy the current directory contents into the container at /music_service
ADD . /autoppia_chat_react-docker/

# Install any needed packages specified in requirements.txt
RUN npm install

RUN npm start


