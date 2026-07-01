# เลขมงคล — Numerology & Fortune-Fixing Site

เว็บไซต์ดูดวง/เลขมงคล สร้างด้วย Next.js (App Router) — **รันได้ทันทีจริง**
ไม่ต้องตั้งค่า Supabase หรือ Omise ก่อน (มีโหมดทดสอบในตัว)

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

เปิด http://localhost:3000 แล้วลองทั้ง flow ได้เลย:
1. กดปุ่มหน้าแรก → ไปหน้า login
2. **โหมดทดสอบ**: กรอกอีเมล/รหัสผ่านอะไรก็ได้ (รหัสผ่านอย่างน้อย 6 ตัว) แล้วกดเข้าสู่ระบบได้ทันที
3. กรอกวันเกิด → ไปหน้า **จ่ายเงินก่อน** (`/checkout`) จะเห็นแค่เลขมงคล 3 ตัว
   เป็นตัวอย่าง (ทีเซอร์) คำทำนายเต็ม/กราฟชีวิต/สถานที่แก้ชง/วอลเปเปอร์ดาวน์โหลด
   ยังไม่ออกจนกว่าจะจ่ายเงิน
4. กด "ปลดล็อกคำทำนายเต็ม + วอลเปเปอร์" → จะเห็น QR code (โหมดทดสอบ)
   พร้อมปุ่ม **"โหมดทดสอบ: กดยืนยันว่าจ่ายแล้ว"**
5. กดปุ่มนั้น → ระบบจะยืนยันสถานะการจ่ายเงินจริงฝั่งเซิร์ฟเวอร์ก่อน
   (ไม่เชื่อ client เฉยๆ) แล้วค่อย "ออกบัตรผ่าน" (paid token) ที่ผูกกับ
   วันเกิดชุดนั้นโดยเฉพาะ ก่อน redirect ไปหน้าผลลัพธ์เต็ม `/result`

## วิธีกันคนเข้าหน้าผลลัพธ์โดยไม่จ่ายเงิน

หน้า `/result` เป็น Server Component ที่เช็ค `token` ใน query string ทุกครั้ง
ก่อน render เนื้อหา ถ้าไม่มี token หรือ token ไม่ตรงกับวันเกิดที่ขอ
(เผื่อมีคนเอา token ของคนอื่นมาใช้กับวันเกิดอื่น) จะ **redirect กลับไปหน้า
checkout ทันที** — ไม่มีทางเห็นเนื้อหาเต็มได้โดยไม่ผ่านการจ่ายเงินจริง

Token ออกจาก `/api/issue-paid-token` ซึ่งจะเช็คสถานะ charge ฝั่งเซิร์ฟเวอร์
เองก่อนเสมอ (ไม่เชื่อ flag จาก client) ดูรายละเอียดที่
`src/lib/auth.ts` (createPaidToken / verifyPaidToken) และ
`src/app/api/issue-paid-token/route.ts`

## ฟอนต์

เปลี่ยนมาใช้ **Charm** (ฟอนต์ไทยลายเส้นโค้งมนแบบลายไทย ให้ความรู้สึกมงคล)
สำหรับหัวข้อ/ตัวเลข และ **Noto Serif Thai** สำหรับข้อความคำทำนายให้ดูมีน้ำหนัก
ขึ้น ส่วน **Noto Sans Thai** ใช้กับเนื้อหาทั่วไป โหลดผ่าน Google Fonts
(`src/app/layout.tsx`) — ใช้งานได้ทันทีตราบใดที่ผู้ใช้มีอินเทอร์เน็ต

## สลับเป็นของจริงเมื่อพร้อม

### Auth จริง (Supabase)
ตอนนี้ระบบ login ใช้ "demo auth" (cookie เซ็นด้วย HMAC, รับอีเมล/รหัสผ่านอะไรก็ได้)
ไฟล์ที่เกี่ยวข้อง: `src/lib/auth.ts`, `src/app/api/auth/*`, `src/middleware.ts`
เมื่อพร้อมใช้งานจริง ให้สลับไปเรียก Supabase Auth แทน (ไฟล์เตรียมไว้แล้วที่
`src/lib/supabase/client.ts` และ `src/lib/supabase/server.ts`)

### Payment จริง (Omise)
`/api/create-charge` เช็คว่ามี `OMISE_SECRET_KEY` ใน env หรือไม่:
- **ไม่มี** → โหมดทดสอบ (QR เปล่าๆ + เก็บสถานะใน memory + ปุ่ม simulate-pay)
- **มี** → เรียก Omise API จริง

ใส่ใน `.env.local`:
```
OMISE_SECRET_KEY=skey_live_xxxxxxxxxxxxxxxxx
```
เมื่อตั้งค่าแล้ว ปุ่ม "โหมดทดสอบ" จะหายไปเอง และ `/api/simulate-pay`
จะปิดใช้งานอัตโนมัติ ตั้งค่า Webhook ใน Omise ให้ชี้มาที่ `/api/payment-webhook`
ด้วยเพื่อความปลอดภัยสองชั้น

## โครงสร้างไฟล์สำคัญ

- `src/app/page.tsx` — หน้า Landing
- `src/app/login/page.tsx` — Login (demo auth)
- `src/app/dashboard/page.tsx` — ฟอร์มกรอกวันเกิด
- `src/app/checkout/page.tsx` — **หน้าจ่ายเงินก่อน** (ทีเซอร์เลขมงคล + QR + simulate-pay)
- `src/app/result/page.tsx` — ผลลัพธ์เต็ม (gated ด้วย paid token) + ดาวน์โหลดวอลเปเปอร์
- `src/lib/numerology.ts` — สูตรคำนวณเลขมงคล (**แก้สูตรจริงที่นี่**)
- `src/lib/predictions.ts` — คำทำนายความรัก/การงาน ราย life path number
- `src/lib/locations.ts` — ข้อมูลสถานที่แก้ชง
- `src/lib/auth.ts` — demo session + paid-token signing/verification
- `src/lib/chargeStore.ts` — in-memory store สำหรับโหมดทดสอบการจ่ายเงิน
- `src/app/api/create-charge/route.ts` — สร้าง charge (จริง/โหมดทดสอบ)
- `src/app/api/issue-paid-token/route.ts` — ออก paid token หลังเช็คว่าจ่ายจริง
- `src/app/api/simulate-pay/route.ts` — จำลองการจ่ายเงินสำเร็จ (โหมดทดสอบ)
- `src/app/api/payment-webhook/route.ts` — รับ webhook ยืนยันการจ่ายเงินจริง

## สิ่งที่ยังเป็น placeholder ต้องแก้ก่อนใช้งานจริงกับลูกค้า

1. สูตรคำนวณเลขมงคลจริงใน `computeCoreNumbers()`
2. ข้อความคำทำนายและสถานที่แก้ชง — ใส่เนื้อหาจริงแทน mock data
3. สลับ auth + payment เป็นของจริงตามขั้นตอนด้านบน
4. paid-token ตอนนี้ไม่มีวันหมดอายุ — ถ้าต้องการจำกัดเวลา ให้เพิ่ม timestamp
   check ใน `verifyPaidToken()` (ฟิลด์ `t` มีอยู่แล้วในตัว payload)
