# Cộng Kho: quản lý kho Cộng Cà Phê

Ứng dụng web quản lý kho cho cửa hàng cà phê. 
## Tính năng
- Danh mục và sản phẩm: bấm danh mục để xem sản phẩm, thêm sản phẩm trực tiếp trong bảng.
- Nhập hàng theo lô: gõ tên sản phẩm, tự tạo sản phẩm mới, theo dõi hạn sử dụng.
- Xuất dùng theo đơn vị dùng (quả, gam, gói), tự trừ từ lô gần hết hạn trước.
- Tiêu hủy, hoàn tác, kiểm kê định kỳ, thống kê tiền nhập, dùng, hủy, hao hụt.
- Phân quyền Nhân viên và Quản lý, sao lưu và khôi phục bằng tệp JSON, xuất CSV.

## Cách dùng
1. Tải `index.html` về máy rồi mở bằng trình duyệt (Chrome, Edge, Firefox).
2. Lần đầu mở: đặt tên Quản lý và mã PIN 4 đến 8 chữ số.
3. Vào Danh mục và Sản phẩm để tạo danh mục, sản phẩm.

## Lưu ý về dữ liệu
- Dữ liệu lưu trong `localStorage` của trình duyệt, chỉ nằm trên máy đang dùng.
- Luôn mở đúng một địa chỉ trên một trình duyệt cố định, và sao lưu JSON định kỳ ở Cài đặt.
- Phân quyền chỉ ở mức giao diện, không thay cho bảo mật tài khoản thật.
