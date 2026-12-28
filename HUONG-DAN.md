# Tạo file APK và EXE bằng GitHub (không cần cài công cụ)

1. Tạo tài khoản tại github.com, bấm **New repository**.
2. Giải nén file zip. Chọn **uploading an existing file** và kéo toàn bộ nội dung bên trong vào, rồi **Commit**.
3. Kiểm tra trong repo có file `.github/workflows/build.yml`. Thư mục bắt đầu bằng dấu chấm có thể bị ẩn và không được tải lên.
   Nếu thiếu: **Add file → Create new file**, đặt tên đúng đường dẫn trên rồi dán nội dung file vào.
4. Mở tab **Actions**, chọn **Build APK va Windows** → **Run workflow** (nếu nó chưa tự chạy).
5. Chạy xong, mở lần chạy đó và tải **Android-APK**, **Windows-EXE** ở mục **Artifacts**.

## Lưu ý
- APK là bản thử (debug): cài trực tiếp được, chưa đưa lên Google Play được. Mỗi lần build lại có thể phải gỡ bản cũ trước khi cài.
- Windows có thể cảnh báo vì file chưa ký: **More info → Run anyway**.
- Discord trên Windows: trong Discord Developer Portal → OAuth2 → Redirects, thêm `http://localhost:4173/`.
- Discord trên Android: chưa hoạt động trong bản APK này.
- Muốn đổi giao diện: thay `www/index.html` rồi Commit, GitHub sẽ build lại.
