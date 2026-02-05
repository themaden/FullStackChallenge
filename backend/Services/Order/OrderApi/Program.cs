using MassTransit;
using Microsoft.EntityFrameworkCore;
using OrderApi.Data;
using Shared;

var builder = WebApplication.CreateBuilder(args);

// 1. Database (PostgreSQL)
builder.Services.AddDbContext<OrderDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. RabbitMQ (MassTransit)
builder.Services.AddMassTransit(x =>
{
    x.UsingRabbitMq((context, cfg) =>
    {
        cfg.Host(builder.Configuration["RabbitMQ:Host"] ?? "localhost", "/", h =>
        {
            h.Username(builder.Configuration["RabbitMQ:Username"] ?? "guest");
            h.Password(builder.Configuration["RabbitMQ:Password"] ?? "guest");
        });
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseAuthorization();
app.MapControllers();

// ROBUST DB MIGRATION STRATEGY
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    var context = services.GetRequiredService<OrderDbContext>();

    int retries = 10;
    while (retries > 0)
    {
        try
        {
            logger.LogInformation("Migrating Order DB... (Attempts remaining: {retries})", retries);
            context.Database.Migrate();
            logger.LogInformation("Order DB migrated successfully!");
            break;
        }
        catch (Exception ex)
        {
            retries--;
            logger.LogError(ex, "Order DB migration failed. Retrying in 3 seconds...");
            Thread.Sleep(3000);
        }
    }
}

app.Run();