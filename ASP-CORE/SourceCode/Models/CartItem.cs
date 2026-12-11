namespace _88242020346_TranHuuThien.Models;

public class CartItem
{
    public int MovieId { get; set; }
    public string Title { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string? PicturePath { get; set; }
    public int Quantity { get; set; }
    public decimal Total => Price * Quantity;
}