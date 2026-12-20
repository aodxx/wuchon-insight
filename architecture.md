# WUCHON INSIGHT — Architecture & Design

## Product
A Thai-language, read-only dashboard for the WUCHON INSIGHT Master Production Tracker. The source of truth remains the linked Google Sheet; this first release is a dated snapshot and must never imply live synchronization.

## Architecture
- Static single-page web app (HTML, CSS, vanilla JavaScript) served by Python's standard HTTP server on port 3000 in Preview.
- Snapshot data from the Google Sheets read connector is embedded in the frontend. No credentials or sheet writes are included.
- Navigation swaps in-page sections. Search, status and production-track filters operate on the local Match_Log snapshot. Source links open Google Sheets in a new tab.
- Route manifest contains `/` only. No database, authentication, server-side API, or third-party data service.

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
- **Brand voice:** Concise and operational. Examples: “ทุกอีเวนต์ ทุกคู่แข่งขัน และทุกขั้นตอนการผลิต รวมไว้ในหน้าจอเดียว”; “ข้อมูลเป็น snapshot — เปิดชีตต้นทางเพื่อตรวจสอบข้อมูลล่าสุด”.
- **Wordmark:** Custom angular W monogram referencing arena beams, paired with a compact WUCHON / INSIGHT STUDIO wordmark.
- **Signature color:** Deep indigo #172B4D with amber #E5A93D.
