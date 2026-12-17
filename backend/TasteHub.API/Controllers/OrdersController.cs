
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TasteHub.API.Data;
using TasteHub.API.DTOs;
using TasteHub.API.Models;

namespace TasteHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController(AppDbContext db) : ControllerBase
{
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create(CreateOrderDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var ids = dto.Items.Select(i => i.ProductId).Distinct().ToList();

        var products = await db.Products
            .Where(p => ids.Contains(p.Id) && p.IsAvailable)
            .ToDictionaryAsync(p => p.Id);

        if (products.Count != ids.Count)
            return BadRequest(new { message = "One or more products are unavailable." });

        var order = new Order
        {
            UserId = userId,
            CustomerName = dto.CustomerName.Trim(),
            Email = dto.Email.Trim(),
            Phone = dto.Phone.Trim(),
            Address = dto.Address.Trim(),
            Notes = dto.Notes?.Trim()
        };

        foreach (var line in dto.Items)
        {
            if (line.Quantity <= 0)
                return BadRequest(new { message = "Quantity must be greater than zero." });

            var product = products[line.ProductId];

            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                ProductName = product.Name,
                UnitPrice = product.Price,
                Quantity = line.Quantity
            });

            order.Total += product.Price * line.Quantity;
        }

        db.Orders.Add(order);
        await db.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetById),
            new { id = order.Id },
            new
            {
                id = order.Id,
                total = order.Total,
                status = order.Status,
                createdAt = order.CreatedAt
            }
        );
    }

    [Authorize]
    [HttpGet("my-orders")]
    public async Task<IActionResult> GetMyOrders()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var orders = await db.Orders
            .AsNoTracking()
            .Where(o => o.UserId == userId)
            .Include(o => o.Items)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => new
            {
                id = o.Id,
                customerName = o.CustomerName,
                total = o.Total,
                status = o.Status,
                createdAt = o.CreatedAt,
                items = o.Items.Select(i => new
                {
                    productName = i.ProductName,
                    unitPrice = i.UnitPrice,
                    quantity = i.Quantity
                })
            })
            .ToListAsync();

        return Ok(orders);
    }

    [Authorize]
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var order = await db.Orders
            .AsNoTracking()
            .Include(o => o.Items)
            .FirstOrDefaultAsync(o => o.Id == id && o.UserId == userId);

        if (order is null)
            return NotFound();

        return Ok(new
        {
            id = order.Id,
            order.CustomerName,
            order.Total,
            order.Status,
            order.CreatedAt,
            items = order.Items.Select(i => new
            {
                i.ProductName,
                i.UnitPrice,
                i.Quantity
            })
        });
    }
}
