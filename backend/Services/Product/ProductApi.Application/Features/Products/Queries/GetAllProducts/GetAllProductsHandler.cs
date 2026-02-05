using MediatR;
using Microsoft.Extensions.Caching.Distributed;
using ProductApi.Application.Interfaces;
using ProductApi.Domain.Entities;
using System.Text.Json;

namespace ProductApi.Application.Features.Products.Queries.GetAllProducts;

public class GetAllProductsHandler : IRequestHandler<GetAllProductsQuery, IEnumerable<Product>>
{
    private readonly IProductRepository _repository;
    private readonly IDistributedCache _cache; // Redis Servisi

    public GetAllProductsHandler(IProductRepository repository, IDistributedCache cache)
    {
        _repository = repository;
        _cache = cache;
    }

    public async Task<IEnumerable<Product>> Handle(GetAllProductsQuery request, CancellationToken cancellationToken)
    {
        string cacheKey = "all_products";

        // 1. Önce Cache'e bak
        var cachedData = await _cache.GetStringAsync(cacheKey);
        if (!string.IsNullOrEmpty(cachedData))
        {
            // Cache'de varsa, JSON'dan geri çevir ve döndür
            return JsonSerializer.Deserialize<IEnumerable<Product>>(cachedData);
        }

        // 2. Cache'de yoksa Veritabanından çek
        var products = await _repository.GetAllAsync();

        // 3. Veriyi Cache'e yaz (Örn: 10 dakika sakla)
        var cacheOptions = new DistributedCacheEntryOptions
        {
            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10)
        };
        await _cache.SetStringAsync(cacheKey, JsonSerializer.Serialize(products), cacheOptions);

        return products;
    }
}