var builder = WebApplication.CreateBuilder(args);

// YARP Servisini ekle ve ayarları appsettings.json'dan oku
builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

// Yönlendirme Middleware'ini aktif et
app.MapReverseProxy();

app.Run();