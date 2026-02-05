using MassTransit;
using Microsoft.AspNetCore.Mvc;
using OrderApi.Data;
using OrderApi.Models;
using Shared;

namespace OrderApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly OrderDbContext _context;
    private readonly IPublishEndpoint _publishEndpoint; // RabbitMQ Yayıncısı

    public OrdersController(OrderDbContext context, IPublishEndpoint publishEndpoint)
    {
        _context = context;
        _publishEndpoint = publishEndpoint;
    }

    [HttpPost]
    public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto orderDto)
    {
        // 1. Siparişi Oluştur (Veritabanı İşlemi)
        var order = new Order
        {
            UserId = orderDto.UserId,
            TotalAmount = orderDto.UnitPrice * orderDto.Quantity,
            Items = new List<OrderItem>
            {
                new OrderItem
                {
                    ProductId = orderDto.ProductId,
                    Quantity = orderDto.Quantity,
                    UnitPrice = orderDto.UnitPrice
                }
            }
        };

        _context.Orders.Add(order);
        await _context.SaveChangesAsync();

        // 2. RabbitMQ'ya Event Fırlat (Async İletişim)
        // Product Service bunu dinleyip stok düşecek.
        await _publishEndpoint.Publish(new OrderCreatedEvent
        {
            OrderId = order.Id,
            ProductId = orderDto.ProductId,
            Quantity = orderDto.Quantity
        });

        return Ok(new { message = "Sipariş alındı", orderId = order.Id });
    }
}

// Basit DTO
public class CreateOrderDto
{
    public int UserId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}