using MediatR;
using Microsoft.Extensions.Caching.Distributed; // Eklendi
using ProductApi.Application.Interfaces;
using ProductApi.Domain.Entities;

namespace ProductApi.Application.Features.Products.Commands.CreateProduct;

public class CreateProductHandler : IRequestHandler<CreateProductCommand, Product>
{
    private readonly IProductRepository _repository;
    private readonly IDistributedCache _cache; // Eklendi

    public CreateProductHandler(IProductRepository repository, IDistributedCache cache)
    {
        _repository = repository;
        _cache = cache;
    }

    public async Task<Product> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        var product = new Product
        {
            Name = request.Name,
            Price = request.Price,
            Description = request.Description,
            Stock = request.Stock
        };

        var createdProduct = await _repository.AddAsync(product);

        // ÖNEMLİ: Yeni ürün eklendi, eski cache listesini sil!
        await _cache.RemoveAsync("all_products");

        return createdProduct;
    }
}