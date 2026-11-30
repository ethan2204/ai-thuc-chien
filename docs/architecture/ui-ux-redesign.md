# Architecture & UI Design: Nâng cấp UI/UX Website AI Thực Chiến Team

**Date:** 2026-11-30
**Status:** accepted
**Language / Stack:** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 + Lucide Icons

## 1. Design System & Visual Direction
- **Phong cách:** Modern Engineering Studio — tương phản cao, kết hợp nền tối `slate-950` ở Navbar/Hero/Footer với nền sáng tinh gọn `slate-50` cho nội dung chính, nhấn bằng sắc **Teal (`teal-500/600`)** và **Cyan/Emerald** cùng hệ màu định danh từng vai trò:
  - `PM`: Teal (`teal-600`)
  - `BA`: Blue/Sky (`blue-600`)
  - `FE`: Violet (`violet-600`)
  - `BE`: Amber (`amber-600`)
- **Typography & Spacing:** Hệ font Inter/system-ui, `tabular-nums` cho số liệu, khoảng cách chuẩn 4px/8px grid, touch target tối thiểu `44x44px` (`min-h-[44px]`).
- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `aria-pressed` cho role filter, `role="dialog"` + `aria-modal="true"` + focus management + `Escape` cho modal, `aria-live="polite"` cho phản hồi sao chép email.

## 2. Component Architecture (`frontend/src/`)
| Component | Trách nhiệm | Contract / Props |
|---|---|---|
| `Navbar.tsx` (New) | Sticky glassmorphism topbar, brand mark, anchor links (`#overview`, `#workflow`, `#team-members`, `#contact`) | Stateless |
| `HeroSection.tsx` (Redesign) | Editorial hero + subtle grid background + dual CTAs + 4-card Capability Metrics strip | Stateless |
| `WorkflowSection.tsx` (New) | 4-step engineering delivery showcase (`01` → `04`) | Stateless |
| `TeamSection.tsx` (Redesign) | Fetch `/api/v1/members`, live member count badge, loading skeleton, error/retry, empty state, grid | Uses `MembersListResponseSchema` |
| `RoleFilter.tsx` (Redesign) | Segmented pill filter bar preserving exact accessible labels | `selectedRole`, `onSelectRole` |
| `MemberCard.tsx` (Redesign) | Role-accented top border, avatar ring, bio, skill pills, `Xem chi tiết` button | `member`, `onSelect` |
| `MemberDetailModal.tsx` (Redesign) | Role-themed header, timeline experience, project cards, contacts + 1-click Copy Email button | `member`, `onClose` |

## 3. Contract Boundary
Không thay đổi API contract `GET /api/v1/members` hay `backend/`. Frontend tiếp tục validate payload qua `MembersListResponseSchema` (Zod) ở boundary.

## 4. Test Strategy (TDD)
- **Unit & Integration UI Tests (`frontend/src/components/__tests__/team.test.tsx`):**
  1. Kiểm tra `Navbar` render các anchor links điều hướng (`#workflow`, `#team-members`, `#contact`).
  2. Kiểm tra `HeroSection` và `WorkflowSection` render đầy đủ nội dung & CTA `#team-members`.
  3. Kiểm tra `TeamSection` tải 4 thành viên từ API và lọc theo vai trò (`FE`, `Tất cả (All)`).
  4. Kiểm tra `MemberDetailModal` mở chi tiết, nút **Sao chép email** gọi `navigator.clipboard.writeText` và hiển thị trạng thái `Đã sao chép`, đóng bằng `Escape`.
  5. Kiểm tra error state (`role="alert"`) và nút `Thử lại`.
- **Typecheck & Build Gate:** `npm run typecheck`, `npm test`, `npm run build` trong `frontend/`.
