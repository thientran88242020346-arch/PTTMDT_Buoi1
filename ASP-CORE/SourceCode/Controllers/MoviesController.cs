using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using _88242020346_TranHuuThien.Data;
using _88242020346_TranHuuThien.Models;
using System.Text.Json;

namespace _88242020346_TranHuuThien.Controllers;

public class MoviesController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly IWebHostEnvironment _env;

    public MoviesController(ApplicationDbContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    // Lưu file ảnh vào wwwroot/images, trả về đường dẫn để lưu trong CSDL
    private async Task<string> SaveImageAsync(IFormFile file)
    {
        if (file == null || file.Length == 0) return null;

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" }.Contains(ext)) return null;

        var folder = Path.Combine(_env.WebRootPath, "images");
        Directory.CreateDirectory(folder);

        var fileName = Guid.NewGuid().ToString("N") + ext;
        using var stream = System.IO.File.Create(Path.Combine(folder, fileName));
        await file.CopyToAsync(stream);
        return "/images/" + fileName;
    }

    // GET: Movies
    public async Task<IActionResult> Index(string searchString, int? genreId)
    {
        ViewData["Genres"] = new SelectList(_context.Genres, "ID", "Name", genreId);
        ViewData["CurrentFilter"] = searchString;

        var movies = _context.Movies.Include(m => m.GenreObj).AsQueryable();

        if (!string.IsNullOrEmpty(searchString))
        {
            movies = movies.Where(m => m.Title.Contains(searchString));
        }

        if (genreId.HasValue)
        {
            movies = movies.Where(m => m.GenreID == genreId.Value);
        }

        return View(await movies.ToListAsync());
    }

    // GET: Movies/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var movie = await _context.Movies
            .Include(m => m.GenreObj)
            .FirstOrDefaultAsync(m => m.ID == id);
        if (movie == null)
        {
            return NotFound();
        }

        return View(movie);
    }

    // GET: Movies/Create
    public IActionResult Create()
    {
        ViewData["GenreID"] = new SelectList(_context.Genres, "ID", "Name");
        return View();
    }

    // POST: Movies/Create
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(Movie movie)
    {
        if (ModelState.IsValid)
        {
            // Không upload thì dùng ảnh mặc định
            movie.PicturePath = await SaveImageAsync(movie.PictureUpload) ?? "/images/no-image.jpg";
            _context.Add(movie);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        ViewData["GenreID"] = new SelectList(_context.Genres, "ID", "Name", movie.GenreID);
        return View(movie);
    }

    // GET: Movies/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var movie = await _context.Movies.FindAsync(id);
        if (movie == null)
        {
            return NotFound();
        }
        ViewData["GenreID"] = new SelectList(_context.Genres, "ID", "Name", movie.GenreID);
        return View(movie);
    }

    // POST: Movies/Edit/5
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, Movie movie)
    {
        if (id != movie.ID)
        {
            return NotFound();
        }

        if (ModelState.IsValid)
        {
            try
            {
                var newPath = await SaveImageAsync(movie.PictureUpload);
                if (newPath != null)
                    movie.PicturePath = newPath;
                else if (string.IsNullOrEmpty(movie.PicturePath))
                    movie.PicturePath = "/images/no-image.jpg";

                _context.Update(movie);
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MovieExists(movie.ID))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }
            return RedirectToAction(nameof(Index));
        }
        ViewData["GenreID"] = new SelectList(_context.Genres, "ID", "Name", movie.GenreID);
        return View(movie);
    }

    // GET: Movies/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var movie = await _context.Movies
            .Include(m => m.GenreObj)
            .FirstOrDefaultAsync(m => m.ID == id);
        if (movie == null)
        {
            return NotFound();
        }

        return View(movie);
    }

    // POST: Movies/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var movie = await _context.Movies.FindAsync(id);
        if (movie != null)
        {
            _context.Movies.Remove(movie);
        }

        await _context.SaveChangesAsync();
        return RedirectToAction(nameof(Index));
    }

    private bool MovieExists(int id)
    {
        return _context.Movies.Any(e => e.ID == id);
    }

    // ================= GIỎ HÀNG (SHOPPING CART) =================
    private const string CART_KEY = "MY_CART";

    private List<CartItem> GetCart()
    {
        var json = HttpContext.Session.GetString(CART_KEY);
        return string.IsNullOrEmpty(json)
            ? new List<CartItem>()
            : JsonSerializer.Deserialize<List<CartItem>>(json) ?? new List<CartItem>();
    }

    private void SaveCart(List<CartItem> cart)
    {
        HttpContext.Session.SetString(CART_KEY, JsonSerializer.Serialize(cart));
    }

    // GET: Movies/Cart
    public IActionResult Cart()
    {
        var cart = GetCart();
        return View(cart);
    }

    // GET: Movies/AddToCart/5
    public async Task<IActionResult> AddToCart(int id)
    {
        var movie = await _context.Movies.FindAsync(id);
        if (movie == null) return NotFound();

        var cart = GetCart();
        var item = cart.FirstOrDefault(c => c.MovieId == id);
        if (item != null)
        {
            item.Quantity++;
        }
        else
        {
            cart.Add(new CartItem
            {
                MovieId = movie.ID,
                Title = movie.Title,
                Price = movie.Price,
                PicturePath = movie.PicturePath,
                Quantity = 1
            });
        }

        SaveCart(cart);
        return RedirectToAction(nameof(Cart));
    }

    // POST: Movies/UpdateCart
    [HttpPost]
    public IActionResult UpdateCart(int id, int quantity)
    {
        var cart = GetCart();
        var item = cart.FirstOrDefault(c => c.MovieId == id);
        if (item != null)
        {
            if (quantity <= 0)
                cart.Remove(item);
            else
                item.Quantity = quantity;

            SaveCart(cart);
        }
        return RedirectToAction(nameof(Cart));
    }

    // GET: Movies/RemoveFromCart/5
    public IActionResult RemoveFromCart(int id)
    {
        var cart = GetCart();
        var item = cart.FirstOrDefault(c => c.MovieId == id);
        if (item != null)
        {
            cart.Remove(item);
            SaveCart(cart);
        }
        return RedirectToAction(nameof(Cart));
    }
}