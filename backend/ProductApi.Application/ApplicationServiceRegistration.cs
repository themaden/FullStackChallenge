using Microsoft.Extensions.DependencyInjection;
using System.Reflection;

namespace ProductApi.Application;

public static class ApplicationServiceRegistration
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        // Şu anki projedeki (Application) tüm MediatR handler'larını bul ve kaydet
        services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly()));

        return services;
    }
}