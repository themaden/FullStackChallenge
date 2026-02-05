namespace ProductApi.Application.Interfaces;

public interface IAuthService
{
    // Performs login and returns a JWT token
    Task<string> LoginAsync(string username, string password);
    
    // Registers a new user
    Task<string> RegisterAsync(string username, string password);
}