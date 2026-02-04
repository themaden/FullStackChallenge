using Microsoft.EntityFrameworkCore;
using ProductApi.Domain.Entities; // Entity'leri tanıması için şart!

namespace ProductApi.Infrastructure.Data;

public class AppDbContext : DbContext // DbContext'ten türetilmeli
{
    // Constructor mutlaka olmalı ki options'ı base sınıfa iletsin
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // Entity'lerin veritabanı tabloları
    public DbSet<Product> Products { get; set; }
    public DbSet<User> Users { get; set; }
}