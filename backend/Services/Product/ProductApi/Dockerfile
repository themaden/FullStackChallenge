# Build Aşaması
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Proje dosyalarını kopyala
COPY ["Services/Product/ProductApi/ProductApi.csproj", "Services/Product/ProductApi/"]
COPY ["Services/Product/ProductApi.Application/ProductApi.Application.csproj", "Services/Product/ProductApi.Application/"]
COPY ["Services/Product/ProductApi.Domain/ProductApi.Domain.csproj", "Services/Product/ProductApi.Domain/"]
COPY ["Services/Product/ProductApi.Infrastructure/ProductApi.Infrastructure.csproj", "Services/Product/ProductApi.Infrastructure/"]

# Bağımlılıkları indir
RUN dotnet restore "Services/Product/ProductApi/ProductApi.csproj"

# Tüm kodları kopyala ve derle
COPY . .
WORKDIR "/src/Services/Product/ProductApi"
RUN dotnet publish "ProductApi.csproj" -c Release -o /app/publish

# Run Aşaması (Sonuç image)
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ProductApi.dll"]