# 🎨 Future Store - Frontend

Modern, hızlı ve kullanıcı dostu arayüz katmanı. Next.js ve Tailwind CSS'in gücüyle geliştirilmiştir.

## 🛠️ Teknoloji Yığını (Stack)

- **Framework:** Next.js 14 (App Router)
- **Dil:** TypeScript
- **State Yönetimi:** Redux Toolkit & React Redux
- **Stil:** Tailwind CSS v4
- **Komponent Kütüphanesi:** Lucide React (İkonlar)
- **Animasyon:** Framer Motion
- **Font:** Geist (Google Fonts)

## 🌟 Öne Çıkan Özellikler

- **Glassmorphism Tasarım:** Modern, yarı saydam cam efektli kartlar ve paneller.
- **Gradient Temalar:** Dinamik ve canlı renk geçişleri.
- **Responsive Yapı:** Mobil ve masaüstü uyumlu.
- **Redux Entegrasyonu:** Sepet ve Kullanıcı oturum yönetimi global state üzerinde tutulur.
- **Güvenlik:** JWT token tabanlı yetkilendirme sistemi entegre edilmiştir.

## 📂 Klasör Yapısı

```bash
frontend/
├── app/                  # Sayfa Yönlendirmeleri (App Router)
│   ├── login/            # Giriş Sayfası
│   ├── register/         # Kayıt Sayfası
│   ├── add/              # Ürün Ekleme Sayfası (Korumalı Route)
│   ├── layout.tsx        # Ana Layout (Navbar, Footer, Providers)
│   └── globals.css       # Global Stiller ve Tailwind Konfigürasyonu
│
├── src/
│   ├── components/       # UI Bileşenleri
│   │   ├── ui/           # Temel UI elemanları (Button, Card)
│   │   ├── ProductList   # Ana ürün listeleme ve filtreleme
│   │   ├── ProductCard   # Tekil ürün kartı
│   │   ├── Navbar & Footer
│   │
│   ├── redux/            # State Yönetimi
│   │   ├── features/     # Slice'lar (Auth, Cart)
│   │   └── store.ts      # Store yapılandırması
│   │
│   └── types/            # TypeScript Tip Tanımları
```

## 🚀 Geliştirme Komutları

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat (localhost:3001)
npm run dev

# Prodüksiyon build al
npm run build

# Prodüksiyonu başlat
npm start
```
