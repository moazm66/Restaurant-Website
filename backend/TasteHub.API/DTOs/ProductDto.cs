namespace TasteHub.API.DTOs;
public record ProductDto(int Id, string Name, string Description, decimal Price, string ImageUrl, decimal Rating, string CategoryName);
