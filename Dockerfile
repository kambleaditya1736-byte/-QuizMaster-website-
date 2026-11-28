FROM nginx:1.27-alpine

LABEL org.opencontainers.image.title="QuizMaster" \
      org.opencontainers.image.description="A responsive online quiz website built with HTML, CSS, and JavaScript"

COPY index.html /usr/share/nginx/html/index.html
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://localhost/ || exit 1
