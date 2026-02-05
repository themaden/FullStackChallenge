var builder = WebApplication.CreateBuilder(args);

// Add YARP service and load configuration from appsettings.json
builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

// Activate routing middleware
app.MapReverseProxy();

app.Run();