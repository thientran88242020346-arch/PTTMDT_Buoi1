using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace _88242020346_TranHuuThien.Models;

public class OrderDetail
{
    public int Id { get; set; }

    public int OrderId { get; set; }
    public Order Order { get; set; }

    public int MovieId { get; set; }
    public Movie Movie { get; set; }

    [Display(Name = "Số lượng")]
    public int Quantity { get; set; }

    [Column(TypeName = "decimal(18, 2)")]
    [Display(Name = "Đơn giá")]
    public decimal UnitPrice { get; set; }
}