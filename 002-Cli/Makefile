#to pull an image from docker hub
pull:
	docker pull <image_name>

#to create and run a new container from an image
run_image:
	docker run -it <NAME>
	docker rum -it --name <name> <img_name>

#list all images
list_images:
	docker images

#pull image from docker hub
pull:
	docker pull <img_name>

#build image from docker file
build:
	docker build -t <my_app>

#remove image
remove:
	docker rmi <img_id>

	docker image rm <img_id>

#inspect image:
inspect:
	docker inspect <img_name>

#run a container
run:
	docker run <name>

#list all running containers
list:
	docker ps

#list all containers
lis_all:
	docker ps -a

#stop a running container
stop:
	docker kill <cntnr_id>

#restart a container
restart:
	docker restart <cntnr_id>

#remove a container
remove:
	docker rm <cntnr_id>

#execute command inside a running container
exec:
	docker exec -it <cntnr_id> /bin/bash