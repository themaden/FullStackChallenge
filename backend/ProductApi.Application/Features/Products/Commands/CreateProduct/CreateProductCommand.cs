using MediatR;
using ProductApi.Domain.Entities;

namespace ProductApi.Application.Features.Products.Commands.CreateProduct;

// Kullanıcıdan gelen verileri taşır.
public class CreateProductCommand : IRequest<Product>
{
    public string Name { get; set; }
    public decimal Price { get; set; }
    public string Description { get; set; }
    public int Stock { get; set; }
}