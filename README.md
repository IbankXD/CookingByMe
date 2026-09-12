# 🍳 CookingByMe - Smart Recipe & Kitchen Assistant

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> **เว็บแอปพลิเคชันจัดการสูตรอาหารอัจฉริยะ** ที่ออกแบบมาเพื่อแก้ปัญหาชีวิตประจำวันของคนทำอาหาร ตั้งแต่ *"มีของในตู้เย็นแค่นี้ ทำอะไรกินได้บ้าง?"* จนถึงโหมดช่วยทำอาหารแบบโฟกัสทีละขั้นตอน พร้อมนาฬิกาจับเวลาในครัว

---

## 🌟 ฟีเจอร์เด่นชูโรง (Key Highlights)

### 1. 🧊 "ตู้เย็นของฉัน" (What's in my fridge? / Smart Ingredient Matcher)
* ติ๊กเลือกหรือพิมพ์วัตถุดิบที่มีติดตู้เย็น เช่น ไข่ไก่, หมูสับ, กุ้ง
* ระบบใช้ **Matching Algorithm** คำนวณความพร้อมของเมนูอาหารแบบเรียลไทม์:
  * 🟢 **วัตถุดิบครบ 100%**: แนะนำเมนูที่พร้อมปรุงได้ทันที
  * 🟡 **ขาด 1-2 อย่าง**: ระบุชัดเจนว่าขาดวัตถุดิบชิ้นไหนบ้าง พร้อมบอกสัดส่วนเปอร์เซ็นต์
* จัดเรียงเมนูที่วัตถุดิบตรงกับความต้องการของผู้ใช้มากที่สุดขึ้นก่อน

### 2. 👨‍🍳 โหมดเข้าครัวปรุงอาหาร (Interactive Cooking Mode & Step Kitchen Timer)
* **Focus View**: หน้าจอแสดงขั้นตอนการทำอาหารแบบเต็มจอ ไร้สิ่งรบกวน ตัวอักษรขนาดใหญ่ อ่านง่ายแม้วางมือถือ/แท็บเล็ตไว้ไกลตัว
* **Checklist เตรียมของ**: ติ๊กเลือกเช็คความพร้อมของวัตถุดิบแต่ละรายการก่อนเริ่มปรุง
* **Built-in Kitchen Timer**: นาฬิกาจับเวลาในครัว มีปุ่มลัด 1 นาที, 3 นาที, 5 นาที, 10 นาที และส่งเสียงเตือนอัตโนมัติ (Web Audio API Synthesizer) เมื่อหมดเวลา

### 3. ⚖️ ตัวคำนวณสัดส่วนวัตถุดิบอัตโนมัติ (Portion / Serving Size Calculator)
* ผู้ใช้สามารถกดปุ่มปรับจำนวนที่ทานได้ตามใจชอบ (เช่น จาก 2 ที่ $\rightarrow$ 4 ที่)
* ระบบคำนวณสเกลตัวเลขของวัตถุดิบทั้งหมด (จำนวนกรัม, ช้อนโต๊ะ, ฟอง) ให้อัตโนมัติด้วย Regular Expression Parser

### 4. 📸 ระบบรูปภาพอาหารจริง (Real Image Upload & Preview)
* รองรับการอัปโหลดไฟล์ภาพจากเครื่อง (File Upload with Base64 Preview)
* รองรับการใส่ Image Web Link (URL) ภายนอก
* แสดงผลรูปภาพอาหารอย่างคมชัดและ Responsive พร้อม Food Emoji Fallback

### 5. 🔐 ระบบจัดการสิทธิ์และการนำทาง (Role-based Auth & React Router)
* แบ่งสิทธิ์ผู้ใช้งาน 2 ระดับ:
  * **Admin**: จัดการสูตรทั้งหมดในระบบ, ลบสูตร, และจัดการหมวดหมู่กลาง (Categories)
  * **Member**: สร้าง/แก้ไขสูตรของตนเอง, กดบันทึกในรายการโปรด (Favorites), และเขียนรีวิว
* มีระบบ **Protected Route** ป้องกันการเข้าถึงผ่าน URL โดยไม่ได้รับอนุญาต

---

## 🔑 บัญชีทดสอบสำหรับ Reviewer (Demo Accounts)

หน้าเข้าสู่ระบบมีปุ่มลัดคลิกเดียวเพื่อกรอกบัญชีทดสอบได้ทันที:

| บทบาท (Role) | ชื่อผู้ใช้ (Username) | รหัสผ่าน (Password) | สิทธิ์การใช้งาน |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | ดูแลระบบทั้งหมด จัดการหมวดหมู่ ลบสูตร |
| **Member** | `member1` | `member123` | สมาชิกทั่วไป สร้างสูตร รีวิว รายการโปรด |

---

## 🏗️ สถาปัตยกรรมระบบ (System Architecture)

```mermaid
graph TD
    User([ผู้ใช้งาน]) --> App[App.jsx]
    
    subgraph State Management [Global Context API]
        AuthCtx[AuthContext.jsx<br/>- currentUser<br/>- login / register / logout]
        RecipeCtx[RecipeContext.jsx<br/>- recipes, categories, favorites<br/>- CRUD, reviews, favorites]
    end

    subgraph Router [React Router v7]
        LoginRoute["/login (AuthPage)"]
        ProtRoute[Protected Route Guard]
        HomeRoute["/ (HomePage)"]
        FridgeRoute["/fridge (FridgePage)"]
        RecipesRoute["/recipes (RecipesPage)"]
        DetailRoute["/recipes/:id (RecipeDetailPage)"]
        NewRoute["/recipes/new (AddRecipePage)"]
        EditRoute["/recipes/:id/edit (EditRecipePage)"]
        FavRoute["/favorites (FavoritesPage)"]
        AdminRoute["/categories (CategoriesPage - Admin Only)"]
    end

    App --> State Management
    State Management --> Router
    ProtRoute --> HomeRoute
    ProtRoute --> FridgeRoute
    ProtRoute --> RecipesRoute
    ProtRoute --> DetailRoute
    ProtRoute --> NewRoute
    ProtRoute --> EditRoute
    ProtRoute --> FavRoute
    ProtRoute --> AdminRoute
```

---

## 🚀 แผนการต่อยอดสู่ Full-Stack (Backend Roadmap)

เพื่อเตรียมพร้อมสำหรับการทำงานจริง โปรเจกต์นี้ถูกออกแบบให้อยู่ในรูปแบบ Modular Component และพร้อมเชื่อมต่อกับ Backend Database ได้ทันที:

### ทางเลือกที่ 1: Supabase (แนะนำสำหรับ Modern Jamstack)
1. สร้างโปรเจกต์บน [Supabase](https://supabase.com)
2. สร้าง Tables: `profiles`, `recipes`, `recipe_ingredients`, `reviews`, `favorites`
3. เชื่อมต่อ `@supabase/supabase-js` เข้ากับ `AuthContext` และ `RecipeContext`
4. ใช้ Supabase Storage Bucket สำหรับจัดเก็บไฟล์รูปภาพอาหาร

### ทางเลือกที่ 2: Node.js / Express RESTful API + PostgreSQL
* **API Endpoints**:
  * `POST /api/auth/register` & `POST /api/auth/login` (JWT Token)
  * `GET /api/recipes` & `GET /api/recipes/:id`
  * `POST /api/recipes` (พร้อม `multer` สำหรับอัปโหลดรูป)
  * `POST /api/recipes/:id/reviews`
  * `POST /api/fridge/match` (ประมวลผล Matching บน Server)

---

## 💻 วิธีการรันโปรเจกต์บนเครื่องของคุณ (Local Setup)

1. **Clone repository**:
   ```bash
   git clone https://github.com/your-username/CookingByMe.git
   cd CookingByMe
   ```

2. **ติดตั้ง Dependencies**:
   ```bash
   npm install
   ```

3. **รัน Development Server**:
   ```bash
   npm run dev
   ```
   เปิดเว็บเบราว์เซอร์ไปที่ `http://localhost:5173`

4. **Build สำหรับ Production**:
   ```bash
   npm run build
   ```

---

## 🌐 การนำขึ้นระบบจริง (Deployment Guide)

### Deploy บน Vercel (ภายใน 1 นาที):
1. นำโปรเจกต์ขึ้น **GitHub**
2. เข้าสู่ระบบ [Vercel](https://vercel.com) แล้วเลือก **"Add New Project"**
3. Import Repository จาก GitHub
4. Framework Preset จะตรวจพบ **Vite** ให้อัตโนมัติ $\rightarrow$ กด **Deploy**
5. สำหรับการรองรับ Single Page Application Routing บน Vercel ให้สร้างไฟล์ `vercel.json` (ถ้าจำเป็น):
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/" }]
   }
   ```

---

## 👨‍💻 พัฒนาโดย
จัดทำขึ้นเพื่อใช้เป็นผลงาน (Portfolio) ด้าน **Frontend / Full-Stack Web Development** แสดงความเชี่ยวชาญด้าน React, State Management, UI/UX Design, และ Complex Client-side Data Algorithms.
