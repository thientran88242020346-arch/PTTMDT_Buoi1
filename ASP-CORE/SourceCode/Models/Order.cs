using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace _88242020346_TranHuuThien.Models;

public class Order
{
    public int Id { get; set; }

    [Display(Name = "Ngày đặt hàng")]
    public DateTime OrderDate { get; set; } = DateTime.Now;

    [Display(Name = "Tài khoản đặt")]
    public string? UserName { get; set; }

    [Required(ErrorMessage = "Vui lòng nhập họ tên người nhận")]
    [StringLength(100)]
    [Display(Name = "Họ tên người nhận")]
    public string CustomerName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Vui lòng nhập số điện thoại")]
    [StringLength(20)]
    [Display(Name = "Số điện thoại")]
    public string PhoneNumber { get; set; } = string.Empty;

    [Required(ErrorMessage = "Vui lòng nhập địa chỉ giao hàng")]
    [StringLength(250)]
    [Display(Name = "Địa chỉ giao hàng")]
    public string ShippingAddress { get; set; } = string.Empty;

    [Column(TypeName = "decimal(18, 2)")]
    [Display(Name = "Tổng tiền")]
    public decimal TotalAmount { get; set; }

    public ICollection<OrderDetail>? OrderDetails { get; set; }
}