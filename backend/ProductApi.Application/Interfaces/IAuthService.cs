namespace ProductApi.Application.Interfaces;

public interface IAuthService
{
    // Giriş yapar ve Token döner
    Task<string> LoginAsync(string username, string password);
    
    // Kayıt olur
    Task<string> RegisterAsync(string username, string password);
}