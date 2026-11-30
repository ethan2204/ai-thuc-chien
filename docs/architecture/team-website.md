# Architecture Design: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted *(đã chốt Q4: TypeScript + Next.js Route Handlers cho Backend API)*
**Owner:** Software Architect
**PRD:** [docs/product/team-website.md](../product/team-website.md) · **SRS:** [docs/srs-team-website.md](../srs-team-website.md)

## 1. System Components & Stack
| Component | Stack | Rationale | CI Type Check |
|---|---|---|---|
| **Frontend Web** | TypeScript + Next.js (App Router, React) + Tailwind CSS | Chuẩn stack web UI responsive, SSR/tối ưu LCP < 2.5s. | `tsc --noEmit` + `zod` parse API response |
| **Backend API** | TypeScript (Next.js Route Handlers + Zod) | Đồng nhất 1 ngôn ngữ TypeScript với Frontend, chia sẻ trực tiếp Zod schema/contract, chạy ổn định trên Node.js v24. | `tsc --noEmit` + `vitest` contract tests |
| **Contract** | OpenAPI / JSON Schema (chi tiết tại `srs-team-website.md` mục 3.2) | Single source of truth giữa FE & BE (#1), giúp FE & BE làm song song. | Contract test |
| **Deployment** | Docker + Docker Compose | Đóng gói đồng nhất môi trường dev và deploy. | `docker compose build` |

## 2. API Endpoints & Typed Contracts
- `GET /api/v1/members?role=PM|BA|FE|BE` — Trả về danh sách 4 thành viên (hỗ trợ lọc theo `role`; bỏ trống hoặc `All` trả về tất cả).
- `GET /api/v1/members/:id` — Trả về hồ sơ chi tiết thành viên hoặc HTTP `404` nếu không tồn tại.

## 3. Delivery Slices (mapped to #1–#7)
1. **Slice 1 (Unblocker — #1):** Chốt JSON/OpenAPI Schema & Seed Data 4 thành viên.
2. **Slice 2 (Backend — #2):** Implement 2 REST endpoints + Unit test + Contract test.
3. **Slice 3 (Frontend Flow — #3, #4, #5):** Hero Section → Members Grid & Role Filter → Member Detail Modal (có thể phát triển song song với #2 dựa trên contract #1).
4. **Slice 4 (E2E MVP — #7):** Kiểm thử E2E happy path trên môi trường tích hợp FE + BE.
5. **Slice 5 (Phase 2 Optimize — #6):** Skeleton loading, Error + Retry state, Responsive polish.
