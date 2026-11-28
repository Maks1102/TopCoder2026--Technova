FROM nginx:1.27-alpine

# Настройки nginx: поддержка адресов без .html и сжатие статики
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Только файлы сайта — без .git, TODO.md, SPECIFICATION.md и Docker-файлов
COPY *.html *.svg *.txt *.xml /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY data/ /usr/share/nginx/html/data/

EXPOSE 80
