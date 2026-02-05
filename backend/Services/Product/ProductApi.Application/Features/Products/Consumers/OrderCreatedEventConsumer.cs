using MassTransit;
using Shared;
using ProductApi.Application.Interfaces;

namespace ProductApi.Application.Features.Products.Consumers;

public class OrderCreatedEventConsumer : IConsumer<OrderCreatedEvent>
{
    private readonly IProductRepository _repository;

    public OrderCreatedEventConsumer(IProductRepository repository)
    {
        _repository = repository;
    }

    public async Task Consume(ConsumeContext<OrderCreatedEvent> context)
    {
        var message = context.Message;
        Console.WriteLine($"[RabbitMQ] Mesaj alındı: Ürün {message.ProductId}, Adet: {message.Quantity}");

        // 1. Ürünü bul
        var product = await _repository.GetByIdAsync(message.ProductId);

        if (product != null)
        {
            // 2. Stok kontrolü ve düşme
            if (product.Stock >= message.Quantity)
            {
                product.Stock -= message.Quantity;
                await _repository.UpdateAsync(product);
                Console.WriteLine($"[RabbitMQ] BAŞARILI: Yeni stok {product.Stock}");
            }
            else
            {
                Console.WriteLine($"[RabbitMQ] HATA: Stok yetersiz!");
            }
        }
    }
}