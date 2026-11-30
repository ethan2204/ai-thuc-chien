# E2E & Verification Report — AI Thực Chiến Team Website

**Ngày kiểm tra:** 2026-11-30  
**Phạm vi:** Sprint 2026-W49 (`#9`) — Issues `#1`–`#7`  
**Stack:** Next.js 15 (App Router), TypeScript strict, Tailwind CSS, Zod, Vitest + React Testing Library

---

## 1. Automated Checks (CI Gate)
| Kiểm tra | Lệnh | Kết quả |
|---|---|---|
| TypeScript static check | `npm run typecheck` (`tsc --noEmit`) | ✅ Pass (0 errors) |
| Unit, Contract & Component Tests | `npm test` (`vitest run`) | ✅ Pass (2 files, 11/11 tests) |
| Production Build | `npm run build` (`next build`) | ✅ Pass (5/5 static pages + 2 API routes) |

## 2. Live Production Server Smoke Check (`next start -p 3030`)
| Endpoint / Route | Kết quả quan sát |
|---|---|
| `GET /` | ✅ HTTP `200` |
| `GET /api/v1/members` | ✅ HTTP `200`, `total: 4` (`PM`, `BA`, `FE`, `BE`) |
| `GET /api/v1/members?role=FE` | ✅ HTTP `200`, `total: 1` |
| `GET /api/v1/members/pm-nguyen-duc-tuan` | ✅ HTTP `200`, `Nguyễn Đức Tuấn` |
| `GET /api/v1/members/not-found` | ✅ HTTP `404` |

## 3. Acceptance Criteria Mapping
- **AC1 (`#3`):** Hero Section hiển thị tên team, slogan, mô tả ngắn, nút CTA `#team-members` và link email liên hệ — ✅ Verified in `team.test.tsx` & `GET /`.
- **AC2 (`#4`, `#5`):** Hiển thị 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) + Modal chi tiết (kinh nghiệm, dự án tiêu biểu, Email/LinkedIn/GitHub) + đóng bằng `Esc` — ✅ Verified in `team.test.tsx`.
- **AC3 (`#4`):** Bộ lọc `All`, `PM`, `BA`, `FE`, `BE` — ✅ Verified in `team.test.tsx` & `members.test.ts`.
- **AC4 (`#1`, `#2`, `#6`):** Dữ liệu động từ API + Skeleton loading + Error state với nút **Thử lại** — ✅ Verified in `team.test.tsx` & `members.test.ts`.
- **AC5 (`#4`, `#6`):** Responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) với nút bấm `min-h-[44px]` — ✅ Implemented & built.
