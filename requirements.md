# Product Requirements — WUCHON INSIGHT

## User goal
ผู้ใช้ต้องการเว็บแอปหน้าตาสวยเพื่อดูข้อมูลใน Google Sheet แทนการอ่านตาราง และต้องการให้ซิงก์ข้อมูลอัตโนมัติกับชีตพร้อมเผยแพร่เว็บสาธารณะ

## Requirements
1. แสดงภาพรวมอีเวนต์ การแข่งขัน สถานะผลิต เงินรางวัล และช่องทางผลิตจากแหล่งข้อมูลจริง
2. มีหน้าแยกสำหรับ Match Log, Fight Program, Run Log และ Creator Feedback พร้อมการค้นหา/กรองที่เกี่ยวข้อง
3. แอปเป็น read-only เสมอ ไม่มี endpoint สำหรับแก้ไขชีต และไม่มี credential ฝั่ง client
4. ซิงก์อัตโนมัติทุก 60 วินาที พร้อมปุ่ม refresh และแสดงเวลาซิงก์/สถานะ หากต้นทางขัดข้อง ให้คงข้อมูลล่าสุดที่แสดงได้และแสดงสถานะผิดพลาด
5. ใช้ Google Visualization endpoint ผ่าน backend ที่จำกัดรายการแท็บแบบ allowlist พร้อม cache 30 วินาทีและ single-flight; ปฏิเสธ method อื่นที่ไม่ใช่ GET/HEAD
6. แสดงข้อมูลว่างตามจริง ไม่สร้างค่าตัวชี้วัดเอง และเปิดลิงก์ต้นทางเมื่อเหมาะสม
7. รองรับ desktop/mobile และภาษาไทยอ่านง่าย
8. เผยแพร่เป็นเว็บสาธารณะตามคำขอ โดยเข้าใจว่าค่าจากแท็บที่เลือกและ endpoint อ่านข้อมูลสาธารณะจะเข้าถึงได้โดยผู้ใช้เว็บ

## Source & access
Google Sheet ID `1Rm3zGkspiyrEugi4f_vjGxz8O6flTpOuoEaTVBXo0rU`, title “WUCHON INSIGHT - Master Production Tracker”. มีแท็บ Dashboard, Match_Log, Event_Master, Run_Log, Creator_Feedback, Fight_Program, Job_Queue และ Error_Log. ผู้ใช้อนุมัติเปลี่ยนสิทธิ์ลิงก์ทั่วไปจาก Editor เป็น Viewer ที่โฟลเดอร์ระดับบนชื่อ “🥵🥵 YouTube🤬🤬 เพื่อสร้างรายได้”; มีผลกับโฟลเดอร์/ไฟล์ย่อยอื่นด้วย

## Freshness semantics
ไม่ใช่ push/instant real-time: เป็น near-real-time polling ทุก 60 วินาที และ Google response cache 30 วินาที. ระบุความถี่นี้ใน UI อย่างตรงไปตรงมา.
