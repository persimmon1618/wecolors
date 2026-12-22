# WeColors

## A. Đưa lên GitHub (nên làm trên máy tính)
1. Đăng nhập github.com → New repository → đặt tên `wecolors`, chọn **Public**.
2. Add file → Upload files → kéo **toàn bộ file trong thư mục đã giải nén** vào → Commit.
3. Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save.
4. Vài phút sau mở `https://<tên-tài-khoản>.github.io/wecolors/`.

## B. Bật tài khoản và thư viện đám mây (Supabase)
1. supabase.com → New project.
2. SQL Editor → dán nội dung `supabase.sql` → Run.
3. Project Settings → API: chép Project URL và publishable (anon) key vào `config.js`, rồi tải file này lên lại GitHub.
4. Authentication → URL Configuration: đặt Site URL và Redirect URL bằng địa chỉ ở bước A4.
5. Email: cấu hình **Custom SMTP** (Authentication → Emails). Email mặc định chỉ gửi cho thành viên dự án, người ngoài sẽ không đăng ký được.

## C. Cài lên điện thoại
Mở địa chỉ trang → iPhone: Chia sẻ → Thêm vào MH chính. Android: menu ⋮ → Thêm vào màn hình chính.
