# AI Tools Landing Page

Landing page cho dịch vụ cung cấp AI tools premium dành cho developers Việt Nam.

## 🚀 Công nghệ sử dụng

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vercel** - Deployment

## 📦 Cài đặt

```bash
# Clone repository (hoặc download zip)
cd ai-tools-landing

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 🌐 Deploy lên Vercel

### Cách 1: Deploy qua GitHub (Khuyến nghị)

1. **Tạo repository trên GitHub:**
   - Vào [github.com](https://github.com)
   - Click "New repository"
   - Đặt tên repository (vd: `ai-tools-landing`)
   - Click "Create repository"

2. **Push code lên GitHub:**
   ```bash
   cd ai-tools-landing
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ai-tools-landing.git
   git push -u origin main
   ```

3. **Deploy trên Vercel:**
   - Vào [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"
   - Import repository từ GitHub
   - Click "Deploy"
   - Đợi 2-3 phút là xong!

### Cách 2: Deploy trực tiếp (Không cần GitHub)

1. **Cài Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd ai-tools-landing
   vercel
   ```
   
3. **Follow các bước:**
   - Login vào Vercel
   - Confirm project settings
   - Deploy!

## 📝 Tùy chỉnh

### Thay đổi thông tin liên hệ

Mở file `app/page.tsx` và tìm section `CTA Section` (dòng ~380):

```tsx
<div className="text-text-dim">your-email@example.com</div>
```

Thay `your-email@example.com` bằng email/số điện thoại của bạn.

### Thay đổi màu sắc

Mở file `app/globals.css` và chỉnh sửa CSS variables:

```css
:root {
  --primary: #00ff9d;  /* Màu chính */
  --bg-dark: #0a0e1a;  /* Background tối */
  /* ... */
}
```

### Thêm/Sửa giá

Mở file `app/page.tsx` và tìm `pricingData` (dòng ~8) để thêm/sửa các gói dịch vụ.

## 🔧 Commands

```bash
npm run dev      # Chạy development server
npm run build    # Build production
npm run start    # Chạy production server
npm run lint     # Lint code
```

## 📱 Responsive

Website đã được tối ưu cho:
- 📱 Mobile
- 💻 Tablet
- 🖥️ Desktop

## ⚡ Performance

- ✅ Server-side rendering
- ✅ Optimized images
- ✅ Fast page loads
- ✅ SEO-friendly

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Check console log (`F12` → Console)
2. Verify dependencies đã install đầy đủ
3. Clear cache và restart dev server

## 📄 License

MIT License - Feel free to use for your projects!
