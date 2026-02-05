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
        Console.WriteLine($"[RabbitMQ] Message received: Product {message.ProductId}, Quantity: {message.Quantity}");

        // 1. Find the product
        var product = await _repository.GetByIdAsync(message.ProductId);

        if (product != null)
        {
            // 2. Check and decrease stock
            if (product.Stock >= message.Quantity)
            {
                product.Stock -= message.Quantity;
                await _repository.UpdateAsync(product);
                Console.WriteLine($"[RabbitMQ] SUCCESS: New stock {product.Stock}");
            }
            else
            {
                Console.WriteLine($"[RabbitMQ] ERROR: Insufficient stock!");
            }
        }
    }
}