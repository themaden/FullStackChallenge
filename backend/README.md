# ⚙️ Future Store - Backend

Bu katman, uygulamanın beyni olarak çalışan mikroservis mimarisidir. Yüksek performanslı, ölçeklenebilir ve güvenli bir yapı sunar.

## 🏗️ Mimari & Teknolojiler

- **Platform:** .NET Core 8 Web API
- **Veritabanı:** PostgreSQL (Code-First Yaklaşımı)
- **ORM:** Entity Framework Core
- **Message Broker:** RabbitMQ (MassTransit kütüphanesi ile)
- **Caching:** Redis (Distributed Cache)
- **API Gateway:** YARP (Yet Another Reverse Proxy)
- **Containerization:** Docker

## 🧩 Servisler

### 1. Product Service (`ProductApi`)
- **Port:** 8080 (Docker İçi)
- **Görevi:** Ürünlerin CRUD işlemlerini yönetir.
- **Özellik:**
  - CQRS deseni kullanır (Command/Query Separation).
  - MediatR kütüphanesi ile Request/Response yönetir.
  - RabbitMQ üzerinden `OrderCreatedEvent` dinler ve stok düşer.
  - Redis cache kullanarak ürünleri hızlı listeler.

### 2. Order Service (`OrderApi`)
- **Port:** 8080 (Docker İçi)
- **Görevi:** Sipariş işlemlerini yönetir.
- **Özellik:**
  - Sipariş oluşturulduğunda RabbitMQ'ya event fırlatır.
  - Veritabanına sipariş kaydını atar.

### 3. API Gateway (`Gateway`)
- **Port:** 5000 (Dış Dünya)
- **Görevi:** Tüm istekleri karşılar ve ilgili mikroservise yönlendirir.
- **Routing:**
  - `/api/products` -> Product Service
  - `/api/orders` -> Order Service
  - `/api/auth` -> Product Service (Auth Controller)

## 🐳 Docker Stack

Proje `docker-compose.yml` ile yönetilir. İçerdiği servisler:

| Servis Adı | Teknoloji | Port (Host:Container) | Açıklama |
|------------|-----------|-----------------------|----------|
| `product_api` | .NET 8 | - | Ürün Servisi |
| `order_api` | .NET 8 | - | Sipariş Servisi |
| `gateway` | YARP | 5000:8080 | Ana Giriş Kapısı |
| `product_db` | PostgreSQL | 5432:5432 | Ürün Veritabanı |
| `order_db` | PostgreSQL | 5433:5432 | Sipariş Veritabanı |
| `rabbitmq` | RabbitMQ | 5672, 15672 | Mesaj Kuyruğu |
| `redis` | Redis | 6379:6379 | Önbellek |

## 🛠️ Nasıl Çalışır?

1. **Başlatma:** `docker-compose up -d --build` komutu ile tüm stack ayağa kalkar.
2. **Migration:** Servisler başladığında `Program.cs` içindeki kod, veritabanı tablolarını otomatik oluşturur (Retry mekanizması ile güvenli başlatma).
3. **Kullanım:** Frontend veya Postman üzerinden `localhost:5000/api/...` adresine istek atılır.

## ⚠️ Önemli Notlar
- **Redis:** Eğer ürün eklerken hata alırsanız Redis konteynerinin çalıştığından emin olun.
- **Healthchecks:** Veritabanlarının tam açılması 10-15 saniye sürebilir, servisler bu sürede bekler ve çökmez.
