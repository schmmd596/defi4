#!/bin/bash
# ═══════════════════════════════════════════════════════════════
# BacPrep - Script de deploiement VPS
# Domaines: bacprep.duckdns.org / bacprepback.duckdns.org
# ═══════════════════════════════════════════════════════════════

set -e

echo "════════════════════════════════════════════"
echo "  BacPrep - Deploiement VPS"
echo "════════════════════════════════════════════"

# ── 1. Mise a jour systeme ──
echo ""
echo "[1/7] Mise a jour du systeme..."
apt update && apt upgrade -y

# ── 2. Installer Docker ──
echo ""
echo "[2/7] Installation de Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com | sh
    systemctl enable docker
    systemctl start docker
    echo "Docker installe avec succes"
else
    echo "Docker deja installe"
fi

# Installer docker compose plugin si absent
if ! docker compose version &> /dev/null; then
    apt install -y docker-compose-plugin
fi

# ── 3. Installer Nginx ──
echo ""
echo "[3/7] Installation de Nginx..."
apt install -y nginx certbot python3-certbot-nginx

# ── 4. Cloner/Copier le projet ──
echo ""
echo "[4/7] Preparation du projet..."
PROJECT_DIR="/root/bacprep"
mkdir -p $PROJECT_DIR

echo "IMPORTANT: Copiez le projet dans $PROJECT_DIR"
echo "Le script continue en supposant que les fichiers sont en place..."

# ── 5. Configurer Nginx ──
echo ""
echo "[5/7] Configuration Nginx..."

# Frontend - bacprep.duckdns.org
cat > /etc/nginx/sites-available/bacprep <<'NGINX'
server {
    listen 80;
    server_name bacprep.duckdns.org;

    location / {
        proxy_pass http://127.0.0.1:3008;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
}
NGINX

# Backend - bacprepback.duckdns.org
cat > /etc/nginx/sites-available/bacprepback <<'NGINX'
server {
    listen 80;
    server_name bacprepback.duckdns.org;

    client_max_body_size 50M;

    location / {
        proxy_pass http://127.0.0.1:5008;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
}
NGINX

# Activer les sites
ln -sf /etc/nginx/sites-available/bacprep /etc/nginx/sites-enabled/
ln -sf /etc/nginx/sites-available/bacprepback /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Tester et recharger Nginx
nginx -t && systemctl reload nginx
echo "Nginx configure"

# ── 6. SSL avec Let's Encrypt ──
echo ""
echo "[6/7] Certificats SSL (Let's Encrypt)..."
certbot --nginx -d bacprep.duckdns.org --non-interactive --agree-tos --email admin@bacprep.mr --redirect || echo "SSL frontend: verifiez que le DNS pointe vers ce serveur"
certbot --nginx -d bacprepback.duckdns.org --non-interactive --agree-tos --email admin@bacprep.mr --redirect || echo "SSL backend: verifiez que le DNS pointe vers ce serveur"

# Auto-renouvellement
systemctl enable certbot.timer

echo ""
echo "[7/7] Lancement des conteneurs Docker..."
echo "Allez dans $PROJECT_DIR et lancez: docker compose up --build -d"

echo ""
echo "════════════════════════════════════════════"
echo "  Deploiement termine!"
echo ""
echo "  Frontend: https://bacprep.duckdns.org"
echo "  Backend:  https://bacprepback.duckdns.org"
echo "════════════════════════════════════════════"
