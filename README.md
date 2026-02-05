# E-Commerce Product Management (Stage 1)

Bu proje, .NET 8 Web API ve Next.js kullanılarak geliştirilmiş, katmanlı mimariye sahip bir ürün yönetim sistemidir.

## 🚀 Proje Hakkında
- **Backend:** .NET 8, Entity Framework Core, PostgreSQL (Docker)
- **Frontend:** Next.js 14 (App Router), TypeScript, TailwindCSS
- **Mimari:** Controller-Service-Repository (Monolithic)

## 🛠 Kurulum ve Çalıştırma

Projenin çalışması için bilgisayarınızda **Docker Desktop**, **.NET 8 SDK** ve **Node.js** yüklü olmalıdır.

### 1. Veritabanını Ayağa Kaldırma (Docker)
Backend klasörüne gidin ve PostgreSQL konteynerini başlatın:

cd backend
docker-compose up -d

2. Backend API Kurulumu
Veritabanı tablolarını oluşturun ve API'yi başlatın:

cd ProductApi
dotnet tool restore  # Local araçları yükler
dotnet ef database update  # Tabloları oluşturur
dotnet run
API şu adreste çalışacaktır: http://localhost:5xxx (Port numarasını terminalden kontrol edin).

3. Frontend Kurulumu
Yeni bir terminal açın ve frontend klasörüne gidin:

Bash
cd frontend
npm install
npm run dev
Uygulama şu adreste çalışacaktır: http://localhost:3000

📝 Özellikler
[x] PostgreSQL veritabanı ile CRUD işlemleri

[x] Swagger API dokümantasyonu

[x] Ürün listeleme ve detay görüntüleme

[x] Yeni ürün ekleme formu


# E-Commerce App - Stage 2 (Advanced Monolith)

Bu proje, **Stage 1**'deki basit yapının **Onion Architecture**, **CQRS**, **Redis Cache** ve **JWT Authentication** ile güçlendirilmiş versiyonudur.

## 🚀 Mimari ve Teknolojiler

### Backend (.NET 8)
- **Onion Architecture:** Core (Domain), Application, Infrastructure, Presentation katmanları.
- **CQRS (MediatR):** Okuma (Query) ve Yazma (Command) işlemlerinin ayrılması.
- **Data Access:** Entity Framework Core (PostgreSQL).
- **Caching:** Redis (Distributed Cache) ile listeleme performansı ve invalidation stratejisi.
- **Security:** JWT (JSON Web Token) tabanlı kimlik doğrulama ve BCrypt şifreleme.
- **Validation:** Giriş ve kayıt işlemleri için veri doğrulama.

### Frontend (Next.js 14)
- **State Management:** Redux Toolkit (RTK) ile global sepet ve auth yönetimi.
- **Auth Integration:** Login/Register sayfaları ve Token yönetimi (Cookies).
- **UI Components:** Ürün filtreleme, sıralama ve dinamik sepet gösterimi.
- **Styling:** TailwindCSS.

## 🛠 Kurulum ve Çalıştırma

### 1. Altyapıyı Başlatma (Docker)
PostgreSQL ve Redis'i ayağa kaldırın:


### Stage 3: Microservices (Final - Mevcut Durum)
Sistem bağımsız servislere bölünmüş ve Docker ile orkestre edilmiştir.

* **Gateway (YARP):** Tek giriş noktası (Port: 5000). Tüm trafiği yönetir.
* **Product Service:** Ürün yönetimi (PostgreSQL).
* **Order Service:** Sipariş yönetimi (PostgreSQL).
* **RabbitMQ:** Servisler arası asenkron iletişim (Event-Driven Stock Updates).
* **Docker Compose:** Tüm altyapının tek komutla ayağa kalkması.

## 🛠 Teknolojiler

| Alan | Teknolojiler |
|---|---|
| **Backend** | .NET 8, EF Core, MassTransit, YARP, CQRS |
| **Frontend** | Next.js 14, TypeScript, Redux Toolkit, TailwindCSS |
| **Data** | PostgreSQL, Redis |
| **Infra** | Docker, Docker Compose, RabbitMQ |

## 🚀 Kurulum ve Çalıştırma

### 1. Backend (Microservices)
Tüm servisleri, veritabanlarını ve kuyruk yapısını ayağa kaldırın:

```bash
cd backend
docker-compose up -d