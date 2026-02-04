using ProductApi.Application;
using ProductApi.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// --- 1. Servis Kayıtları (Dependency Injection) ---

// Application Katmanı (MediatR ve Handler'lar)
builder.Services.AddApplicationServices();

// Infrastructure Katmanı (Veritabanı, Repository, EF Core)
// appsettings.json'dan ConnectionString okuması için Configuration gönderiyoruz.
builder.Services.AddInfrastructureServices(builder.Configuration);

// API Standart Servisleri
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS Ayarları (Frontend'in erişebilmesi için)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        b => b.AllowAnyOrigin()
          .AllowAnyMethod()
          .AllowAnyHeader());
});

var app = builder.Build();

// --- 2. Middleware Hattı (HTTP Request Pipeline) ---

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowAll"); // CORS politikasını aktif et

app.UseAuthorization();

app.MapControllers(); // Controller'ları haritala

app.Run();