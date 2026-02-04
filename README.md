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


### Adım 2: Stage 1'i Bitirme ve Commit
Bu dosyayı da ekleyerek Stage 1'i sonlandıralım.

```bash