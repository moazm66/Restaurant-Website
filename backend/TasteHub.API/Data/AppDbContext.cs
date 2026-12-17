
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TasteHub.API.Models;

namespace TasteHub.API.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<ApplicationUser>(options)
{
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Product>().Property(p => p.Price).HasPrecision(10, 2);
        modelBuilder.Entity<Product>().Property(p => p.Rating).HasPrecision(2, 1);
        modelBuilder.Entity<Order>().Property(o => o.Total).HasPrecision(10, 2);
        modelBuilder.Entity<OrderItem>().Property(i => i.UnitPrice).HasPrecision(10, 2);

        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Burgers" },
            new Category { Id = 2, Name = "Italian" },
            new Category { Id = 3, Name = "Healthy" },
            new Category { Id = 4, Name = "Desserts" },
            new Category { Id = 5, Name = "Drinks" }
        );

        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Smash House Burger", Description = "Double smashed beef, cheddar, pickles & our secret sauce.", Price = 245, Rating = 4.9m, CategoryId = 1, ImageUrl = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900" },
            new Product { Id = 2, Name = "Truffle Cream Pasta", Description = "Silky parmesan cream, mushrooms and a hint of truffle.", Price = 285, Rating = 4.8m, CategoryId = 2, ImageUrl = "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900" },
            new Product { Id = 3, Name = "Crispy Chicken Bowl", Description = "Golden chicken, fresh greens, avocado and sesame dressing.", Price = 220, Rating = 4.9m, CategoryId = 3, ImageUrl = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900" },
            new Product { Id = 4, Name = "Margherita Pizza", Description = "Tomato, mozzarella, basil and a crisp stone-baked crust.", Price = 260, Rating = 4.7m, CategoryId = 2, ImageUrl = "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900" },
            new Product { Id = 5, Name = "Chocolate Sundae", Description = "Chocolate, vanilla ice cream and crunchy toppings.", Price = 115, Rating = 4.8m, CategoryId = 4, ImageUrl = "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900" },
            new Product { Id = 6, Name = "Mango Cooler", Description = "A refreshing mango drink with a citrus twist.", Price = 85, Rating = 4.6m, CategoryId = 5, ImageUrl = "https://images.unsplash.com/photo-1546173159-315724a31696?w=900" }
        );
    }
}
