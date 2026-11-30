# Architecture Design: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted *(Q4 đã chốt: TypeScript + Next.js App Router full-stack)*
**Owner:** Software Architect
**PRD:** [docs/product/team-website.md](../product/team-website.md) · **SRS:** [docs/srs-team-website.md](../srs-team-website.md)

## 1. System Components & Stack
| Component | Stack | Rationale | CI Type Check |
|---|---|---|---|
| **Frontend Web** | TypeScript + Next.js (App Router, React 19) + Tailwind CSS | Chuẩn stack web UI responsive, SSR/tối ưu LCP < 2.5s. | `tsc --noEmit` + `zod` parse API response |
| **Backend API** | TypeScript (Next.js Route Handlers `/api/v1/...`) | Gọn nhẹ, đồng nhất 1 ngôn ngữ TypeScript cho cả FE & BE, dễ đóng gói Docker và chạy test chung. | `tsc --noEmit` + Vitest contract tests |
| **Contract** | TypeScript + Zod Schema (`src/contracts/member.ts`) | Single source of truth giữa FE & BE (#1), kiểm tra cả compile-time lẫn runtime. | Contract test (Vitest) |
| **Deployment** | Docker / Node.js (`next build` + `next start`) | Đóng gói đồng nhất môi trường dev và deploy. | `npm run build` |

## 2. API Endpoints & Typed Contracts
- `GET /api/v1/members?role=PM|BA|FE|BE` — Trả về danh sách 4 thành viên (hỗ trợ lọc theo `role`; bỏ trống hoặc `All` trả về tất cả).
- `GET /api/v1/members/:id` — Trả về hồ sơ chi tiết thành viên hoặc HTTP `404` nếu không tồn tại.

## 3. Delivery Slices (mapped to #1–#7)
1. **Slice 1 (Unblocker — #1):** Chốt JSON/OpenAPI Schema & Seed Data 4 thành viên.
2. **Slice 2 (Backend — #2):** Implement 2 REST endpoints + Unit test + Contract test.
3. **Slice 3 (Frontend Flow — #3, #4, #5):** Hero Section → Members Grid & Role Filter → Member Detail Modal (có thể phát triển song song với #2 dựa trên contract #1).
4. **Slice 4 (E2E MVP — #7):** Kiểm thử E2E happy path trên môi trường tích hợp FE + BE.
5. **Slice 5 (Phase 2 Optimize — #6):** Skeleton loading, Error + Retry state, Responsive polish.
