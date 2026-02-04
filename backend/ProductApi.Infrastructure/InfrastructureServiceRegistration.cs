using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ProductApi.Application.Interfaces;
using ProductApi.Infrastructure.Data;
using ProductApi.Infrastructure.Repositories;
using ProductApi.Infrastructure.Services;

namespace ProductApi.Infrastructure;

public static class InfrastructureServiceRegistration
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
    {
        // Veritabanı bağlantısı
          
        services.AddStackExchangeRedisCache(options =>
      {
        options.Configuration = "localhost:6379"; // Docker'daki Redis adresi
        options.InstanceName = "ECommerce_"; // Key'lerin başına eklenecek ön ek
      });
        services.AddDbContext<AppDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));

        // Repository bağlantısı (Dependency Injection)
        services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<IAuthService, AuthService>(); // <-- BU SATIRI EKLE
        
        return services;
    }
}