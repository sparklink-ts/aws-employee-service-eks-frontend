#FROM node:18.20.4
FROM node:22.17.0
#RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app
#COPY package.json /usr/src/app/
COPY . /usr/src/app
#RUN npm cache clean
RUN npm install -g @angular/cli
RUN npm install --force
#COPY . /usr/src/app/
EXPOSE 5012
#CMD ["npm","start"]
CMD ["ng", "serve", "--host", "0.0.0.0"]