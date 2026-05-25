#!/bin/bash
set -e

# Generar key si no existe
php artisan key:generate --force --no-interaction 2>/dev/null || true

# Esperar a que MySQL esté listo
echo "Esperando a MySQL..."
for i in $(seq 1 30); do
    php artisan migrate --force --no-interaction 2>/dev/null && break
    echo "MySQL no listo, reintentando en 3s... ($i/30)"
    sleep 3
done

# Cache de configuración
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Iniciar Apache
exec apache2-foreground
