namespace OrderApi.Models;

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; } // Siparişi kim verdi?
    public DateTime OrderDate { get; set; } = DateTime.UtcNow;
    public decimal TotalAmount { get; set; }
    
    // Siparişin içindeki ürünler (Basitleştirilmiş JSON olarak tutabiliriz veya ayrı tablo yapabiliriz. Şimdilik basit gidelim)
    public List<OrderItem> Items { get; set; } = new();
}

public class OrderItem
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}