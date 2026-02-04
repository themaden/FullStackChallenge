using MediatR;
using ProductApi.Application.Interfaces;
using ProductApi.Domain.Entities;

namespace ProductApi.Application.Features.Products.Queries.GetAllProducts;

// Bu sınıf mektubu açar ve gereğini yapar.
public class GetAllProductsHandler : IRequestHandler<GetAllProductsQuery, IEnumerable<Product>>
{
    private readonly IProductRepository _repository;

    public GetAllProductsHandler(IProductRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<Product>> Handle(GetAllProductsQuery request, CancellationToken cancellationToken)
    {
        // Repository'den veriyi ister ve döner.
        return await _repository.GetAllAsync();
    }
}