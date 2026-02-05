using Microsoft.AspNetCore.Mvc;
using ProductApi.Application.Interfaces;

namespace ProductApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] UserDto request)
    {
        try
        {
            var result = await _authService.RegisterAsync(request.Username, request.Password);
            return Ok(new { message = result });
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] UserDto request)
    {
        var token = await _authService.LoginAsync(request.Username, request.Password);
        if (token == null)
            return Unauthorized(new { message = "Kullanıcı adı veya şifre hatalı" });

        return Ok(new { token });
    }
}

// Basit DTO (Aynı dosyanın altına koyabilirsin veya DTOs klasörüne alabilirsin)
public class UserDto
{
    public string Username { get; set; }
    public string Password { get; set; }
}