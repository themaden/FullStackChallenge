# Build Aşaması
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Proje dosyasını kopyala
COPY ["Services/Order/OrderApi/OrderApi.csproj", "Services/Order/OrderApi/"]

# Bağımlılıkları indir
RUN dotnet restore "Services/Order/OrderApi/OrderApi.csproj"

# Tüm kodları kopyala ve derle
COPY . .
WORKDIR "/src/Services/Order/OrderApi"
RUN dotnet publish "OrderApi.csproj" -c Release -o /app/publish

# Run Aşaması
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "OrderApi.dll"]