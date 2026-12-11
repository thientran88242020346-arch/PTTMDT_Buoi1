using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using _88242020346_TranHuuThien.Data;
using _88242020346_TranHuuThien.Models;

namespace _88242020346_TranHuuThien.Controllers;

[Authorize]
public class OrdersController : Controller
{
    private readonly ApplicationDbContext _context;
    private const string CART_KEY = "MY_CART";

    public OrdersController(ApplicationDbContext context)
    {
        _context = context;
    }

    private List<CartItem> GetCart()
    {
        var json = HttpContext.Session.GetString(CART_KEY);
        return string.IsNullOrEmpty(json)
            ? new List<CartItem>()
            : JsonSerializer.Deserialize<List<CartItem>>(json) ?? new List<CartItem>();
    }

    // GET: Orders
    public async Task<IActionResult> Index()
    {
        var userName = User.Identity?.Name;
        var orders = await _context.Orders
            .Where(o => o.UserName == userName)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();
        return View(orders);
    }

    // GET: Orders/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null) return NotFound();

        var order = await _context.Orders
            .Include(o => o.OrderDetails)
            .ThenInclude(od => od.Movie)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order == null) return NotFound();

        return View(order);
    }

    // GET: Orders/Checkout
    public IActionResult Checkout()
    {
        var cart = GetCart();
        if (!cart.Any())
        {
            return RedirectToAction("Cart", "Movies");
        }

        ViewBag.Cart = cart;
        return View(new Order());
    }

    // POST: Orders/Checkout
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Checkout(Order order)
    {
        var cart = GetCart();
        if (!cart.Any())
        {
            return RedirectToAction("Cart", "Movies");
        }

        if (ModelState.IsValid)
        {
            order.OrderDate = DateTime.Now;
            order.UserName = User.Identity?.Name ?? "Khách";
            order.TotalAmount = cart.Sum(x => x.Total);
            order.OrderDetails = cart.Select(item => new OrderDetail
            {
                MovieId = item.MovieId,
                Quantity = item.Quantity,
                UnitPrice = item.Price
            }).ToList();

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            HttpContext.Session.Remove(CART_KEY);
            return RedirectToAction(nameof(Details), new { id = order.Id });
        }

        ViewBag.Cart = cart;
        return View(order);
    }
}
