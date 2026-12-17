# Website Bán Vé Xem Phim Trực Tuyến – ASP.NET Core MVC (.NET 10)

## 1. Thông tin sinh viên
- **Họ và tên:** Trần Hữu Thiện
- **MSSV:** 88242020346
- **Học phần:** Phát triển ứng dụng Thương mại điện tử (UEH)
- **Giảng viên hướng dẫn:** TS. Nguyễn Mạnh Tuấn
- Link web http://uehptudw88242020346.somee.com

## 2. Mục tiêu và công nghệ sử dụng
Xây dựng ứng dụng Web thương mại điện tử bán vé xem phim trực tuyến theo mô hình MVC với đầy đủ quy trình từ quản lý danh mục, giỏ hàng đến đặt hàng và lưu trữ dữ liệu trên SQL Server.
- **Framework:** ASP.NET Core MVC (.NET 10.0)
- **ORM & Xác thực:** Entity Framework Core, ASP.NET Core Identity
- **Cơ sở dữ liệu:** Microsoft SQL Server (Somee Cloud Hosting)
- **Giao diện:** Razor Views, Bootstrap 5, quản lý giỏ hàng bằng `ISession`

## 3. Các chức năng chính
- **Quản lý tài khoản:** Đăng ký, xác thực tài khoản và đăng nhập/đăng xuất với ASP.NET Core Identity.
- **Quản lý Thể loại & Phim (CRUD):** Thêm, xem, sửa, xóa thể loại và phim; kiểm tra hợp lệ dữ liệu bằng Custom Validation (`CheckDateGreaterThanTodayAttribute`, `GenreAttribute`).
- **Upload & hiển thị hình ảnh:** Tải ảnh poster lưu vào `wwwroot/images`, tự động gán ảnh mặc định `no-image.jpg` khi không chọn ảnh và giữ nguyên ảnh cũ khi cập nhật.
- **Tìm kiếm & lọc sản phẩm:** Tìm kiếm phim theo tên và lọc theo từng thể loại ngay trên trang chủ.
- **Giỏ hàng (Session):** Thêm phim vào giỏ, cập nhật số lượng, xóa sản phẩm và tự động tính tổng tiền.
- **Đặt hàng & Lịch sử đơn hàng:** Nhập thông tin nhận hàng (`Checkout`), lưu hóa đơn (`Orders`, `OrderDetails`) xuống SQL Server và xem lại lịch sử đơn hàng đã đặt.

## 4. Cấu trúc thư mục
```text
ASP-CORE/
├── README.md                                  # Tài liệu mô tả và hướng dẫn cài đặt dự án
├── SourceCode/                                # Mã nguồn ASP.NET Core MVC (.NET 10)
│   ├── Controllers/                           # MoviesController, GenresController, OrdersController
│   ├── Data/                                  # ApplicationDbContext
│   ├── Migrations/                            # Các tệp Entity Framework Core Migrations
│   ├── Models/                                # Movie, Genre, CartItem, Order, OrderDetail
│   ├── Validation/                            # Custom Validation Attributes
│   ├── Views/                                 # Giao diện Razor Views & _Layout.cshtml
│   ├── wwwroot/                               # Tài nguyên tĩnh (CSS, JS, images)
│   ├── appsettings.example.json               # Tệp cấu hình chuỗi kết nối mẫu
│   └── Program.cs                             # Cấu hình dịch vụ, SQL Server, Session và Routing
├── Report/
│   └── BaiTap_CaNhan_ASP_CORE_LMS.docx        # Báo cáo kết quả thực hiện kèm ảnh minh chứng
└── images/                                    # Thư mục lưu các ảnh chụp màn hình minh chứng

