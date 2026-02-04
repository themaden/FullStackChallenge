using MediatR;
using ProductApi.Domain.Entities;

namespace ProductApi.Application.Features.Products.Queries.GetAllProducts;

// Bu sınıf sadece bir "İstek" belirtir, logic içermez.
// Geriye List<Product> döneceğini söylüyoruz.
public class GetAllProductsQuery : IRequest<IEnumerable<Product>>
{
    
}