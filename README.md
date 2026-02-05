Markdown
# 🚀 E-Commerce Evolution: From Monolith to Microservices

Bu repo, basit bir E-Ticaret uygulamasının modern yazılım mimarisi prensipleriyle adım adım geliştirilerek **Microservices** yapısına dönüştürülmesini içeren kapsamlı bir Full Stack projesidir.

## 📅 Projenin Evrim Süreci (Stacks)

Bu proje 3 ana aşamadan (Stage) geçerek final haline ulaşmıştır:

### 🟡 Stage 1: The Monolith (Başlangıç)
* **Amaç:** Temel çalışan bir sistem kurmak.
* **Yapı:** Tek katmanlı .NET Web API ve PostgreSQL.
* **Özellikler:** Basit CRUD işlemleri, Swagger dokümantasyonu.

### 🟠 Stage 2: Advanced Monolith (Gelişmiş Mimari)
* **Amaç:** Kod kalitesini artırmak ve performans/güvenlik eklemek.
* **Mimari:** Onion Architecture (Clean Architecture).
* **Teknolojiler:**
    * **CQRS (MediatR):** Okuma ve yazma sorumluluklarının ayrılması.
    * **Redis:** Dağıtık önbellekleme (Caching).
    * **JWT Auth:** Güvenli kimlik doğrulama.
    * **Redux Toolkit:** Frontend state yönetimi.

### 🟢 Stage 3: Microservices (Final - Mevcut Durum)
* **Amaç:** Sistemi ölçeklenebilir, bağımsız servislere bölmek.
* **Mimari:** Event-Driven Microservices.
* **Bileşenler:**
    * **API Gateway (YARP):** Tüm trafiği yöneten tek giriş noktası.
    * **Product Service:** Ürün ve stok yönetimi.
    * **Order Service:** Sipariş işlemleri.
    * **RabbitMQ:** Servisler arası asenkron iletişim (Sipariş -> Stok Düşme).
    * **Docker Compose:** Tüm altyapının (Db, Redis, RabbitMQ, Apps) orkestrasyonu.

---

## 🛠 Teknoloji Yığını (Tech Stack)

| Alan | Teknolojiler |
|---|---|
| **Backend** | .NET 8, C#, EF Core, MassTransit |
| **Frontend** | Next.js 14, TypeScript, Redux Toolkit, TailwindCSS |
| **Veri** | PostgreSQL, Redis (Distributed Cache) |
| **Infra** | Docker, Docker Compose, RabbitMQ (Message Broker) |
| **Gateway** | YARP (Yet Another Reverse Proxy) |

---

## 🚀 Hızlı Başlangıç (Quick Start)

Tüm projeyi (Backend + Frontend + Altyapı) ayağa kaldırmak için aşağıdaki adımları izleyin.

### 1. Backend & Altyapıyı Başlatma
Docker Desktop'ın açık olduğundan emin olun.

```bash
cd backend
docker-compose up --build -d
Bu komut Gateway, API'lar, Veritabanları, Redis ve RabbitMQ'yu başlatır.

2. Frontend'i Başlatma
Bash
cd frontend
npm install
npm run dev
3. Erişim Adresleri
Web Uygulaması: http://localhost:3000

API Gateway: http://localhost:5000

RabbitMQ Paneli: http://localhost:15672 (Kullanıcı: guest / Şifre: guest)

✅ Test Senaryosu
Frontend üzerinden kayıt olun ve giriş yapın.

Listeden bir ürün seçin ve sepete ekleyin.

"Siparişi Tamamla" butonuna basın.

Sipariş Order Service'e gider, veritabanına yazılır.

RabbitMQ üzerinden bir event fırlatılır.

Product Service eventi yakalar ve ürün stoğunu günceller.


---

### 2. Backend Dokümantasyonu (`backend/README.md`)
*Bu dosya `backend` klasörünün içinde duracak. Teknik detayları içerir.*

```markdown
# ⚙️ Microservices Backend

Bu klasör, projenin backend servislerini ve altyapı kodlarını içerir. Sistem **Docker Compose** ile orkestre edilmiştir.

## 📂 Servis Yapısı

### 1. Gateway (ApiGateway)
* **Teknoloji:** YARP (Microsoft Reverse Proxy)
* **Port:** `5000`
* **Görevi:** Dış dünyadan gelen istekleri karşılar ve ilgili mikroservise (Product veya Order) yönlendirir.
* **Routelar:**
    * `/api/products/*` -> Product Service
    * `/api/orders/*` -> Order Service
    * `/api/auth/*` -> Product Service

### 2. Product Service
* **Mimari:** Onion Architecture + CQRS.
* **Port:** `5001` (Container içi: 8080)
* **Veritabanı:** PostgreSQL (ProductDb)
* **Özellikler:**
    * JWT Authentication & Authorization.
    * Redis Caching (Listeleme performansı için).
    * RabbitMQ Consumer (Stok güncelleme eventlerini dinler).

### 3. Order Service
* **Mimari:** Layered Architecture.
* **Port:** `5002` (Container içi: 8080)
* **Veritabanı:** PostgreSQL (OrderDb)
* **Özellikler:**
    * Sipariş oluşturma.
    * RabbitMQ Publisher (Sipariş oluşunca event fırlatır).

---

## 🐳 Docker Yapılandırması

`docker-compose.yml` dosyası aşağıdaki servisleri ayağa kaldırır:

| Servis | Container Name | Port | Açıklama |
|---|---|---|---|
| **Gateway** | `gateway` | **5000** | Ana Giriş Kapısı |
| **Product API** | `product_api` | - | Sadece Gateway erişir |
| **Order API** | `order_api` | - | Sadece Gateway erişir |
| **RabbitMQ** | `ecommerce_rabbitmq` | 5672 / 15672 | Mesajlaşma |
| **Redis** | `ecommerce_redis` | 6379 | Cache |
| **Postgres (Product)**| `product_db` | 5432 | Ürün DB |
| **Postgres (Order)** | `order_db` | 5433 | Sipariş DB |

## 🔧 Geliştirme Notları (Manuel Çalıştırma)

Docker kullanmadan geliştirmek isterseniz:

1.  RabbitMQ ve DB'lerin çalıştığından emin olun.
2.  `appsettings.json` dosyalarındaki `Host` ayarlarını `localhost` olarak güncelleyin.
3.  Servisleri ayrı terminallerde başlatın:
    ```bash
    dotnet run --project Services/Product/ProductApi --urls=http://localhost:5001
    dotnet run --project Services/Order/OrderApi --urls=http://localhost:5002
    dotnet run --project Gateway/ApiGateway --urls=http://localhost:5000
    ```
3. Frontend Dokümantasyonu (frontend/README.md)
Bu dosya frontend klasörünün içinde duracak.

Markdown
# 💻 E-Commerce Frontend

Next.js 14 ve Redux Toolkit kullanılarak geliştirilmiş modern bir E-Ticaret arayüzü. Backend servisleriyle **API Gateway** üzerinden haberleşir.

## 🛠 Özellikler

* **Next.js 14 (App Router):** Modern ve hızlı React framework'ü.
* **Redux Toolkit:** Global state yönetimi.
    * `authSlice`: Kullanıcı girişi ve Token yönetimi.
    * `cartSlice`: Sepet işlemleri ve tutar hesaplama.
* **Authentication:** JWT tabanlı güvenli giriş ve kayıt sayfaları.
* **Ürün Listeleme:**
    * Arama (Search).
    * Filtreleme ve Sıralama.
    * Stok durumuna göre buton kontrolü.
* **Sipariş Süreci:** Giriş yapmış kullanıcılar sepetteki ürünleri satın alabilir.

## 🚀 Kurulum

Bağımlılıkları yükleyin:
```bash
npm install
Projeyi başlatın:

Bash
npm run dev
Uygulama http://localhost:3000 adresinde çalışacaktır.

⚙️ Yapılandırma
.env.local dosyası API bağlantısını yönetir. Stage 3 (Microservices) için Gateway adresine bakmalıdır:

Kod snippet'i
NEXT_PUBLIC_API_URL=http://localhost:5000/api
📂 Klasör Yapısı
src/app: Sayfalar (Login, Register, Home).

src/components: UI Bileşenleri (Navbar, ProductList).

src/redux: Redux store ve slice dosyaları.

src/types: TypeScript tip tanımları.


---

### Son Adım: Commit

Dosyaları oluşturduktan sonra bu dokümantasyon güncellemesini kaydedelim:


cd ~/FullStackChallenge
git add .
git commit -m "docs: Add comprehensive READMEs for Root, Backend and Frontend cov



Projeyi böyle çalıştırrı


1. Terminal: Backend (Motoru Çalıştır) ⚙️
Bu terminalde veritabanlarını, RabbitMQ'yu, Gateway'i ve API servislerini Docker içinde ayağa kaldıracağız.

Backend klasörüne git:

Bash
cd ~/FullStackChallenge/backend
Eski kalıntıları temizle (Garanti olsun):

Bash
sudo docker-compose down -v
Tüm sistemi inşa et ve başlat:

Bash
sudo docker-compose up --build -d
(Bu işlem ilk seferde imajları indireceği için 1-2 dakika sürebilir. -d parametresi arka planda çalışmasını sağlar, terminali kilitlemez.)

Her şeyin çalıştığını kontrol et:

Bash
sudo docker ps
Listede şunları görmelisin: gateway, product_api, order_api, rabbitmq, redis, product_db, order_db. Hepsi "Up" durumundaysa motor çalışıyor!

2. Terminal: Frontend (Arayüzü Başlat) 🖥️
Şimdi kullanıcıların göreceği yüzü başlatalım. Bunun için yeni bir terminal penceresi aç.

Frontend klasörüne git:

Bash
cd ~/FullStackChallenge/frontend
Next.js uygulamasını başlat:

Bash
npm run dev
Terminalde Ready in ... ms yazısını ve http://localhost:3000 adresini gördüğünde işlem tamamdır.

3. Tarayıcı: Büyük Test (Grand Tour) 🌍
Şimdi sistemi gerçek bir kullanıcı gibi test edelim.

Tarayıcıyı Aç: http://localhost:3000 adresine git.

Kayıt Ol / Giriş Yap:

Sağ üstten "Kayıt Ol"a tıkla, yeni bir kullanıcı oluştur.

Otomatik giriş yapmazsa "Giriş Yap" sayfasından gir.

Ürünleri İncele:

Ana sayfada ürünleri görmelisin. (Bu veri: Frontend -> Gateway -> Product Service -> DB yolunu izledi).

Alışveriş Yap:

Bir ürünü "Sepete Ekle" (Örneğin stoğu 100 olan bir ürün).

Sepet ikonunun yanındaki "Siparişi Tamamla" butonuna bas.

Microservices Büyüsünü İzle:

Sipariş başarılı mesajı alacaksın.

Sayfayı yenile.

Stok artık 99 olmalı!

Arka planda ne oldu?

Sen butona bastın.

Frontend, Gateway'e (Port 5000) isteği attı.

Gateway, isteği Order Service'e yönlendirdi.

Order Service siparişi kaydetti ve RabbitMQ'ya "Sipariş Alındı" diye bağırdı.

Product Service bu bağırışı duydu ve veritabanındaki stoğu düşürdü.

Sistemi Nasıl Durdurursun?
İşin bittiğinde bilgisayarını yormamak için sistemi kapatmak istersen:

Frontend: Çalışan terminalde CTRL + C tuşuna bas.

Backend: Backend klasöründeyken:

Bash
sudo docker-compose down
Tebrikler! Full Stack, Microservices mimarili, Dockerize edilmiş, Event-Driven çalışan bir E-Ticaret projesini başarıyla tamamladın ve çalıştırdın. 🏆

```bash