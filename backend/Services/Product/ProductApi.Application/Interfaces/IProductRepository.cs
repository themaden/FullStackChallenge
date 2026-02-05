using ProductApi.Domain.Entities;

namespace ProductApi.Application.Interfaces;

public interface IProductRepository
{
    Task<IEnumerable<Product>> GetAllAsync();
    Task<Product> AddAsync(Product product);
    
    // --- YENİ EKLENENLER ---
    Task<Product?> GetByIdAsync(int id);
    Task UpdateAsync(Product product);
}