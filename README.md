# Cộng Kho: quản lý kho Cộng Cà Phê

Ứng dụng web quản lý kho cho cửa hàng cà phê. Chạy hoàn toàn trên trình duyệt, chỉ một tệp `index.html`, không cần cài đặt hay máy chủ.

## Tính năng
- Danh mục và sản phẩm: bấm danh mục để xem sản phẩm, thêm sản phẩm trực tiếp trong bảng.
- Nhập hàng theo lô: gõ tên sản phẩm, tự tạo sản phẩm mới, theo dõi hạn sử dụng (trái cây tính từ ngày nhập).
- Xuất dùng theo đơn vị dùng (quả, gam, gói), tự trừ từ lô gần hết hạn trước.
- Tiêu hủy, hoàn tác, kiểm kê định kỳ, thống kê tiền nhập, dùng, hủy, hao hụt.
- Phân quyền Nhân viên và Quản lý, sao lưu và khôi phục bằng tệp JSON, xuất CSV.

## Cách dùng
1. Tải `index.html` về máy rồi mở bằng trình duyệt (Chrome, Edge, Firefox).
2. Lần đầu mở: đặt tên Quản lý và mã PIN 4 đến 8 chữ số.
3. Vào Danh mục và Sản phẩm để tạo danh mục, sản phẩm. Ứng dụng không có dữ liệu mẫu.

## Lưu ý về dữ liệu
- Dữ liệu lưu trong `localStorage` của trình duyệt, chỉ nằm trên máy đang dùng.
- Luôn mở đúng một địa chỉ trên một trình duyệt cố định, và sao lưu JSON định kỳ ở Cài đặt.
- Phân quyền chỉ ở mức giao diện, không thay cho bảo mật tài khoản thật.

## Tài liệu
Bản phân tích hệ thống: [docs/Ban_phan_tich_kho_Cong.docx](docs/Ban_phan_tich_kho_Cong.docx)
