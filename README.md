# E-commerce Shop

ระบบ E-commerce พัฒนาด้วย **Next.js** (App Router), **Prisma**, **MySQL** และ **Tailwind CSS**

## คุณสมบัติ

- **Auth System**: สมัครสมาชิก, เข้าสู่ระบบ, สิทธิ์ Admin/Customer
- **Customer**: ดูสินค้า, ตะกร้า, โปรไฟล์, ชำระเงิน (Demo)
- **Admin**: จัดการสินค้า (CRUD), ดูรายการสั่งซื้อพร้อมที่อยู่จัดส่ง

## การติดตั้ง

1. ติดตั้ง dependencies:
   ```bash
   npm install
   ```

2. สร้างไฟล์ `.env` และตั้งค่า DATABASE_URL:
   ```
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/ecommerce"
   SESSION_SECRET="your_32_char_or_longer_secret_key"
   ```

3. สร้างฐานข้อมูล MySQL และรัน migration:
   ```bash
   npx prisma migrate dev
   ```
   หรือใช้ `npx prisma db push` หากยังไม่มี migrations

4. Seed ข้อมูลทดสอบ (admin/customer123):
   ```bash
   npx prisma db seed
   ```

5. รันเซิร์ฟเวอร์พัฒนา:
   ```bash
   npm run dev
   ```

## บัญชีทดสอบ

- **Admin**: username `admin`, password `admin123`
- **Customer**: username `customer`, password `customer123`
