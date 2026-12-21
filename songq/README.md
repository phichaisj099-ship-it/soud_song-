# SongQ
ระบบขอเพลงผ่าน QR สำหรับนักดนตรีสดในร้านอาหาร (HTML + JavaScript + Supabase ไม่ต้อง build)

- `index.html` หน้าลูกค้า (`?t=5` คือโต๊ะ 5)
- `musician.html` หน้านักดนตรี

## ลองเดโม
รัน `python -m http.server` แล้วเปิด http://localhost:8000
โหมดเดโมเก็บข้อมูลในเบราว์เซอร์เดียว ลูกค้ากับนักดนตรีต้องเปิดคนละแท็บในเครื่องเดียวกัน

## ใช้งานจริง
1. สร้างโปรเจกต์ที่ supabase.com แล้วรัน `schema.sql` ใน SQL Editor
2. Authentication > Users เพิ่มบัญชีนักดนตรี แล้วคัดลอก User UID มารัน
   `insert into musicians values ('USER-UID');`
3. ปิดการสมัครสมาชิกเองในหน้าตั้งค่า Authentication
4. ใส่ Project URL และ anon key ใน `config.js`

## ขึ้น GitHub
สร้าง repository เปล่าชื่อ `songq` บน GitHub แล้วรันในโฟลเดอร์นี้

    git init
    git add .
    git commit -m "SongQ first version"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/songq.git
    git push -u origin main

จากนั้นไปที่ Settings > Pages > Deploy from a branch > main / (root)
หน้าลูกค้าจะอยู่ที่ https://YOUR-NAME.github.io/songq/

## ข้อจำกัดของเวอร์ชันนี้
- รองรับร้านเดียว รีเฟรชคิวทุก 4 วินาที
- การจำกัด 3 เพลงต่อโต๊ะกันได้เฉพาะการกดซ้ำทั่วไป ผู้ใช้ยังเปลี่ยนเลขโต๊ะในลิงก์ได้
- ข้อมูลคำขอ (รวมชื่อเล่นและข้อความ) อ่านได้สาธารณะ
- ยังไม่มีโหวตและทิป
