# ----------------------------------------------------------------------
# ETAPA 1: BUILDER (Compilación de la Aplicación Angular)
# ----------------------------------------------------------------------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

# Instala las dependencias
RUN npm ci --silent --prefer-online

# Copia el resto de los archivos de la aplicación Angular
COPY . .

RUN npx ng build --configuration production

FROM nginx:alpine

# Copia la configuración personalizada de Nginx para el ruteo de Angular 
# (necesario para refrescar páginas que no sean la raíz, 'deep linking')
COPY ./nginx/nginx-custom.conf /etc/nginx/conf.d/default.conf

# Copia los archivos estáticos compilados de la etapa 'builder' a Nginx
# ¡Asegúrate de que la ruta 'dist/gestor-tareas-frontend' coincida con tu carpeta de salida!
COPY --from=builder /app/dist/gestor-tareas-frontend/browser /usr/share/nginx/html

# El contenedor expone el puerto estándar de Nginx
EXPOSE 80

# Comando por defecto (iniciar Nginx)
CMD ["nginx", "-g", "daemon off;"]