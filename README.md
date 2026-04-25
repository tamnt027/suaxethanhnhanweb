# Sửa Máy Thành Nhân – Website

Trang web quảng cáo cho tiệm sửa xe máy **Thành Nhân** tại Đức Hòa, Tây Ninh.
Thiết kế theo hướng **mobile-first**, responsive đầy đủ trên mobile / tablet / desktop.

- 📍 30AP Bình Tiền 1, Đức Hòa, Tây Ninh
- 📞 0366 115 759
- 🕗 7:00 – 19:00 (cả T7 & CN)

## Cấu trúc

```
SuaXeThanhNhanWebsite/
├── index.html       # Trang chính (single-page)
├── styles.css       # CSS mobile-first (576 / 768 / 992 / 1200px breakpoints)
├── script.js        # Tương tác: menu, smooth-scroll, counter, scroll-spy
├── render.yaml      # Render.com Blueprint config
├── .gitignore
└── README.md
```

## Chạy local

Đây là static site thuần, không cần build. Mở `index.html` trực tiếp, hoặc chạy:

```bash
# Python
python -m http.server 8080

# Node (nếu có npx)
npx serve .
```

Mở http://localhost:8080

---

## 🚀 Deploy lên Render.com

Render.com cho phép host static site **miễn phí** (free tier) với HTTPS, CDN tự động.

### Bước 1 — Đẩy code lên Git (GitHub / GitLab / Bitbucket)

```bash
cd d:/ProgramingProject/SuaXeThanhNhanWebsite

git init
git add .
git commit -m "Initial: trang web tiệm sửa xe Thành Nhân"

# Tạo repo trên GitHub: https://github.com/new
# Đặt tên: sua-xe-thanh-nhan (ví dụ)
git branch -M main
git remote add origin https://github.com/<USERNAME>/sua-xe-thanh-nhan.git
git push -u origin main
```

### Bước 2 — Tạo tài khoản Render.com

1. Vào https://render.com → **Get Started** (đăng nhập bằng GitHub cho nhanh)
2. Cho phép Render truy cập repo vừa tạo

### Bước 3 — Deploy bằng 1 trong 2 cách:

#### Cách A — Blueprint (tự động, dùng `render.yaml` đã có)

1. Trên Render Dashboard → **New +** → **Blueprint**
2. Chọn repo `sua-xe-thanh-nhan`
3. Render sẽ tự đọc `render.yaml` → bấm **Apply**
4. Đợi 1–2 phút → website live tại `https://sua-xe-thanh-nhan.onrender.com`

#### Cách B — Tạo thủ công qua Dashboard

1. Render Dashboard → **New +** → **Static Site**
2. Chọn repo `sua-xe-thanh-nhan`
3. Cấu hình:
   - **Name**: `sua-xe-thanh-nhan`
   - **Branch**: `main`
   - **Build Command**: *(để trống)*
   - **Publish Directory**: `./`
4. Bấm **Create Static Site**
5. Đợi 1–2 phút → xong

### Bước 4 — Cập nhật website

Mỗi lần `git push` lên branch `main`, Render **tự động** rebuild & deploy lại.

```bash
# Sau khi sửa file
git add .
git commit -m "Cập nhật nội dung"
git push
# → Render auto deploy ~1 phút
```

### Bước 5 — Custom domain (tùy chọn)

Nếu có domain riêng (vd: `suaxethanhnhan.com`):

1. Render Dashboard → site của bạn → **Settings** → **Custom Domains**
2. Add domain → Render hiện CNAME / A record cần cấu hình
3. Vào nhà cung cấp domain (Namecheap, GoDaddy, Tenten, Mắt Bão...) thêm record
4. Render tự cấp **SSL miễn phí** (Let's Encrypt) sau vài phút

---

## Tính năng đã implement

- ✅ Mobile-first responsive (5 breakpoints: 360 / 576 / 768 / 992 / 1200px)
- ✅ Hamburger menu trên mobile, full nav trên desktop
- ✅ Floating call/Zalo/Messenger button (cố định góc phải)
- ✅ Pulse animation trên nút gọi điện
- ✅ Smooth-scroll, scroll-spy active link
- ✅ Animated counter cho số liệu (5000+ khách hàng, v.v.)
- ✅ Fade-in animations khi scroll tới
- ✅ SEO meta tags (title, description, keywords)
- ✅ Google Maps embed (vị trí Bình Tiền 1, Đức Hòa)
- ✅ Click-to-call (`tel:`), Zalo deep-link
- ✅ Cache headers tối ưu cho CSS/JS qua `render.yaml`
- ✅ `prefers-reduced-motion` accessibility

## Tùy chỉnh

| Cần đổi gì | File | Tìm |
|------------|------|-----|
| Số điện thoại | `index.html` | `0366115759` (replace all) |
| Địa chỉ | `index.html` | `30AP Bình Tiền 1` |
| Giờ làm việc | `index.html` | `7:00 – 19:00` |
| Màu chủ đạo | `styles.css` | `--primary: #FF6B00` |
| Ảnh hero | `styles.css` | `.hero { background: ... }` |
| Bản đồ | `index.html` | `<iframe src="https://www.google.com/maps?q=..."` |
