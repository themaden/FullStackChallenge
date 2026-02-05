#!/bin/bash

echo "🚀 E-Ticaret Projesi Yeniden Başlatılıyor..."

# 1. Backend Servislerini Durdur ve Temizle
echo "📦 Backend servisleri temizleniyor..."
cd backend
if command -v sudo >/dev/null 2>&1; then
    sudo docker-compose down -v
else
    docker-compose down -v
fi

# 2. Servisleri İnşa Et ve Başlat
echo "🏗️  Servisler inşa ediliyor (Bu işlem ilk seferde biraz sürebilir)..."
if command -v sudo >/dev/null 2>&1; then
    sudo docker-compose up -d --build
else
    docker-compose up -d --build
fi

echo "✅ Backend Başlatıldı!"
echo "⏳ Veritabanının hazırlanması için 10-15 saniye bekleniyor..."
sleep 15

# 3. Kontrol Et
if command -v sudo >/dev/null 2>&1; then
    sudo docker ps
else
    docker ps
fi

echo "🎉 Hazır! Frontend'i başlatmak için yeni bir terminalde 'cd frontend && npm run dev' komutunu çalıştırın."
