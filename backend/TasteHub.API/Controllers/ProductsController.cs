using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TasteHub.API.Data;
using TasteHub.API.DTOs;
namespace TasteHub.API.Controllers;
[ApiController, Route("api/[controller]")]
public class ProductsController(AppDbContext db) : ControllerBase {
 [HttpGet] public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll([FromQuery] int? categoryId, [FromQuery] string? search) {
  var query=db.Products.AsNoTracking().Include(p=>p.Category).Where(p=>p.IsAvailable);
  if(categoryId.HasValue) query=query.Where(p=>p.CategoryId==categoryId.Value);
  if(!string.IsNullOrWhiteSpace(search)) query=query.Where(p=>p.Name.Contains(search)||p.Description.Contains(search));
  return Ok(await query.OrderBy(p=>p.Id).Select(p=>new ProductDto(p.Id,p.Name,p.Description,p.Price,p.ImageUrl,p.Rating,p.Category!.Name)).ToListAsync());
 }
 [HttpGet("{id:int}")] public async Task<ActionResult<ProductDto>> GetById(int id) { var p=await db.Products.Include(x=>x.Category).FirstOrDefaultAsync(x=>x.Id==id&&x.IsAvailable); return p is null?NotFound():Ok(new ProductDto(p.Id,p.Name,p.Description,p.Price,p.ImageUrl,p.Rating,p.Category!.Name)); }
}
