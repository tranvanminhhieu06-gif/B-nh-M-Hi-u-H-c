# Bánh Mì Hiếu Học

Website bán bánh mì cho học sinh, sinh viên: thực đơn, giỏ hàng, mã giảm giá HSSV và form đặt hàng (nhận tại quầy, giao cổng trường hoặc KTX).

## Chạy thử

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```bash
python -m http.server 5173
```

rồi vào http://localhost:5173

## Cấu trúc

- `index.html` — nội dung trang, icon và hình minh hoạ SVG
- `styles.css` — giao diện (design tokens ở đầu file)
- `app.js` — dữ liệu thực đơn, giỏ hàng, mã giảm giá, form đặt hàng
- `design-system/` — design system (màu, font, quy tắc)

## Ghi chú

- Đơn hàng **chưa được gửi đi đâu** (chưa có backend). Chỗ cần nối nằm ở dòng `TODO` trong `app.js`.
- Mã giảm giá HSSV: `HIEUHOC` (giảm 10%).
