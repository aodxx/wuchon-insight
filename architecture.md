# WUCHON INSIGHT — Architecture & Design

## Product & data flow
แดชบอร์ดภาษาไทยแบบอ่านอย่างเดียวสำหรับ WUCHON INSIGHT Master Production Tracker ข้อมูลต้นทางเป็น Google Sheet ID `1Rm3zGkspiyrEugi4f_vjGxz8O6flTpOuoEaTVBXo0rU` โดยสิทธิ์ Anyone-with-link ของโฟลเดอร์ต้นทางถูกลดเป็น Reader ตามคำยืนยันของผู้ใช้

Node.js built-in HTTP server ให้บริการหน้าเว็บและ endpoint `/api/data` ฝั่ง server เรียก Google Visualization endpoint แบบ unauthenticated read-only สำหรับแท็บที่กำหนดไว้ล่วงหน้า 8 แท็บเท่านั้น ไม่มี credential ใน client, ไม่มี write route และมี server cache 30 วินาทีพร้อม single-flight ลดคำขอซ้ำ ตัว client polling ทุก 60 วินาที และมีปุ่ม refresh ด้วยตนเอง หากซิงก์ผิดพลาดจะคงข้อมูลที่โหลดล่าสุดและแสดงสถานะ error

## Deployment
Preview and container run `node server.js` on `PORT` (default 3000); `/_app/health` is the health endpoint. Dockerfile is dependency-free and uses Node 22. Hybrid publication builds frontend files into `dist/`; routes send `/api/*` and health checks to the container, with assets and remaining routes served statically. There is no database or login.

## Design — สถิติสดร่วมสมัย
- **Design movement:** Contemporary editorial analytics dashboard with a restrained arena-inspired identity.
- **Core principles:** Scannable at a glance; Thai-first readability; clear provenance; useful density without spreadsheet-like clutter.
- **Color philosophy:** Deep indigo communicates reliability, warm amber marks key figures and attention, pale neutral backgrounds preserve long-form readability, and green is reserved for completed states.
- **Palette:** #172B4D, #E5A93D, #F4F6F9, #FFFFFF, #2F8F68, #667085.
- **Layout paradigm:** Persistent compact navigation rail, wide dashboard canvas, asymmetrical hero with metrics, and stacked editorial information panels.
- **Signature elements:** Monogram arena mark; a restrained arena-ring graphic in the hero; warm accent rules and status chips.
- **Interaction philosophy:** Direct navigation, immediate search/filter response, and detail disclosure in a focused modal; all data remains read-only.
- **Animation:** Short 160–220 ms opacity/translation transitions; respect `prefers-reduced-motion`; no continuously moving decoration.
- **Typography:** Noto Sans Thai for Thai and Latin UI; heavy display headings, tabular numerals for KPIs, readable 14–16px body text.
- **Brand essence:** Production intelligence for the WUCHON team, translating a working spreadsheet into a readable operational view. Precise, grounded, energetic.
- **Brand voice:** Concise and operational. Examples: “ทุกอีเวนต์ ทุกคู่แข่งขัน และทุกขั้นตอนการผลิต รวมไว้ในหน้าจอเดียว”; “ซิงก์ล่าสุดเมื่อใด ดูสถานะได้จากแถบด้านบน”.
- **Wordmark:** Custom angular W monogram referencing arena beams, paired with a compact WUCHON / INSIGHT STUDIO wordmark.
- **Signature color:** Deep indigo #172B4D with amber #E5A93D.

## Operational note
The published site is public and exposes only the read-only dashboard and the eight configured sheet views through its API. The underlying source remains accessible to anyone with its link as a Viewer; the folder-level change affects all items under the shared parent, as explicitly confirmed by the user. “Live” means periodic refresh (60 seconds), not Google push notifications or instantaneous updates.
