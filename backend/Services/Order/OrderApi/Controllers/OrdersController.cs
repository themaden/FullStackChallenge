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
    private readonly IPublishEndpoint _publishEndpoint; // RabbitMQ Publisher

    public OrdersController(OrderDbContext context, IPublishEndpoint publishEndpoint)
    {
        _context = context;
        _publishEndpoint = publishEndpoint;
    }

    [HttpPost]
    public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto orderDto)
    {
        // 1. Create Order (Database Operation)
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

        // 2. Publish Event to RabbitMQ (Async Communication)
        // Product Service will listen and decrease stock
        await _publishEndpoint.Publish(new OrderCreatedEvent
        {
            OrderId = order.Id,
            ProductId = orderDto.ProductId,
            Quantity = orderDto.Quantity
        });

        return Ok(new { message = "Order received", orderId = order.Id });
    }
}

// Simple DTO
public class CreateOrderDto
{
    public int UserId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}