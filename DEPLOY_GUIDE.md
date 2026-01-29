# 📘 HƯỚNG DẪN DEPLOY LÊN VERCEL.COM - CHI TIẾT

## 🎯 Mục tiêu
Deploy landing page Next.js lên Vercel để có URL public, miễn phí, và cực nhanh.

---

## 📋 Yêu cầu trước khi bắt đầu

✅ Đã có code landing page (folder `ai-tools-landing`)
✅ Có tài khoản GitHub (nếu chưa có, tạo tại [github.com](https://github.com))
✅ Có tài khoản Vercel (nếu chưa có, tạo tại [vercel.com](https://vercel.com))

---

## 🚀 PHƯƠNG ÁN 1: Deploy qua GitHub (KHUYẾN NGHỊ)

### Bước 1: Tạo Repository trên GitHub

1. Vào [github.com](https://github.com) và đăng nhập
2. Click nút **"New"** (màu xanh lá) hoặc vào [github.com/new](https://github.com/new)
3. Điền thông tin:
   - **Repository name:** `ai-tools-landing` (hoặc tên bạn muốn)
   - **Description:** "Landing page for AI tools subscription"
   - Chọn **Public** (để free deploy)
   - ❌ KHÔNG tick "Add a README file"
   - ❌ KHÔNG tick ".gitignore" và "license"
4. Click **"Create repository"**
5. **SAO CHÉP** URL repository (sẽ có dạng: `https://github.com/USERNAME/ai-tools-landing.git`)

### Bước 2: Push Code lên GitHub

Mở **Terminal/Command Prompt** và chạy:

```bash
# Di chuyển vào thư mục project
cd ai-tools-landing

# Khởi tạo Git
git init

# Add tất cả files
git add .

# Commit
git commit -m "Initial commit - AI Tools Landing Page"

# Đổi tên branch thành main
git branch -M main

# Add remote (THAY YOUR_USERNAME bằng username GitHub của bạn)
git remote add origin https://github.com/YOUR_USERNAME/ai-tools-landing.git

# Push code lên GitHub
git push -u origin main
```

**Lưu ý:** Nếu lần đầu push, GitHub sẽ yêu cầu đăng nhập:
- Username: username GitHub của bạn
- Password: **KHÔNG phải password**, phải dùng **Personal Access Token**

**Tạo Personal Access Token:**
1. Vào [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click "Generate new token" → "Generate new token (classic)"
3. Chọn scope: `repo` (full control)
4. Click "Generate token"
5. **SAO CHÉP** token ngay (chỉ hiện 1 lần!)
6. Dùng token này thay cho password khi push

### Bước 3: Deploy trên Vercel

1. Vào [vercel.com](https://vercel.com) và đăng nhập
   - Khuyến nghị: Đăng nhập bằng GitHub để dễ link

2. Click **"Add New..."** → **"Project"**

3. **Import Git Repository:**
   - Vercel sẽ list các repository GitHub của bạn
   - Tìm và click **"Import"** ở repository `ai-tools-landing`
   - Nếu không thấy, click "Adjust GitHub App Permissions" để grant access

4. **Configure Project:**
   - **Framework Preset:** Next.js (auto-detect)
   - **Root Directory:** `./` (giữ nguyên)
   - **Build Command:** `npm run build` (auto)
   - **Output Directory:** `.next` (auto)
   - **Environment Variables:** Để trống (không cần)

5. Click **"Deploy"**

6. **Đợi 2-3 phút** để Vercel build và deploy

7. **XONG!** Vercel sẽ cho bạn URL:
   - Production URL: `https://ai-tools-landing.vercel.app` (hoặc tương tự)
   - Có thể custom domain sau

---

## ⚡ PHƯƠNG ÁN 2: Deploy trực tiếp (Không cần GitHub)

### Bước 1: Cài đặt Vercel CLI

```bash
npm install -g vercel
```

### Bước 2: Deploy

```bash
# Di chuyển vào thư mục project
cd ai-tools-landing

# Deploy
vercel
```

### Bước 3: Follow Terminal Prompts

```
? Set up and deploy "~/ai-tools-landing"? [Y/n] Y
? Which scope do you want to deploy to? (Chọn account của bạn)
? Link to existing project? [y/N] N
? What's your project's name? ai-tools-landing
? In which directory is your code located? ./
Auto-detected Project Settings (Next.js):
- Build Command: next build
- Output Directory: .next
- Development Command: next dev --port $PORT
? Want to override the settings? [y/N] N
```

**Deploying...**

Kết quả:
```
✅ Production: https://ai-tools-landing-xxx.vercel.app [deployed]
```

---

## 🔄 Update Code (Sau khi đã deploy lần đầu)

### Nếu deploy qua GitHub:

```bash
# Sau khi sửa code
git add .
git commit -m "Update pricing or features"
git push
```

→ Vercel **tự động** build và deploy lại!

### Nếu deploy qua Vercel CLI:

```bash
# Sau khi sửa code
vercel --prod
```

---

## 🌐 Custom Domain (Tùy chọn)

### Nếu bạn có domain riêng (vd: aitools.vn):

1. Vào Vercel Dashboard
2. Chọn project `ai-tools-landing`
3. Vào tab **"Settings"** → **"Domains"**
4. Nhập domain của bạn
5. Follow hướng dẫn để update DNS records

**DNS Records cần thêm:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## ✅ Kiểm tra sau khi deploy

- [ ] Website accessible qua URL
- [ ] Tất cả sections hiển thị đúng
- [ ] Responsive trên mobile/tablet
- [ ] Links hoạt động (scroll smooth, buttons, etc.)
- [ ] Performance tốt (Vercel tự optimize)

---

## 🐛 Troubleshooting

### Lỗi: "Build failed"

**Nguyên nhân:** Thiếu dependencies hoặc code lỗi

**Cách fix:**
```bash
# Test build locally trước
npm install
npm run build

# Nếu build thành công locally thì deploy lại
```

### Lỗi: "Authentication failed" khi push GitHub

**Nguyên nhân:** Sai password/token

**Cách fix:**
- Dùng Personal Access Token thay vì password
- Xem hướng dẫn tạo token ở Bước 2 phía trên

### Lỗi: "Module not found"

**Nguyên nhân:** Chưa cài dependencies

**Cách fix:**
```bash
npm install
```

---

## 💡 Tips & Tricks

### 1. Preview Deployments
Mỗi lần push code, Vercel tạo **preview URL** để bạn test trước khi lên production.

### 2. Environment Variables
Nếu cần thêm API keys, vào:
- Vercel Dashboard → Project → Settings → Environment Variables

### 3. Analytics
Vercel cung cấp analytics miễn phí:
- Dashboard → Project → Analytics

### 4. Speed Insights
Xem performance metrics:
- Dashboard → Project → Speed Insights

---

## 📞 Cần hỗ trợ?

1. **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
2. **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
3. **Vercel Support:** [vercel.com/support](https://vercel.com/support)

---

## 🎉 Kết luận

Bây giờ landing page của bạn đã LIVE và có thể chia sẻ với khách hàng!

**URL mẫu:** `https://ai-tools-landing-xxx.vercel.app`

**Next steps:**
- Share URL với khách hàng
- Setup custom domain (nếu có)
- Monitor analytics
- Update content khi cần

Good luck! 🚀
