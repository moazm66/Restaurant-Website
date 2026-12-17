using System.ComponentModel.DataAnnotations;
namespace TasteHub.API.DTOs;
public class CreateOrderDto { [Required, MaxLength(100)] public string CustomerName { get; set; } = string.Empty; [Required, EmailAddress] public string Email { get; set; } = string.Empty; [Required, MaxLength(30)] public string Phone { get; set; } = string.Empty; [Required, MaxLength(300)] public string Address { get; set; } = string.Empty; [MaxLength(1000)] public string? Notes { get; set; } [Required, MinLength(1)] public List<CreateOrderItemDto> Items { get; set; } = []; }
public class CreateOrderItemDto { [Range(1, int.MaxValue)] public int ProductId { get; set; } [Range(1, 50)] public int Quantity { get; set; } }
