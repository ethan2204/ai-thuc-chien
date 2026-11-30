# PRD: Nâng cấp UI/UX Website Giới Thiệu AI Thực Chiến Team

**Date:** 2026-11-30
**Status:** accepted
**Owner:** Product / Design
**GitHub Project:** https://github.com/users/ethan2204/projects/1

## Problem
Giao diện MVP hiện tại của website giới thiệu **AI Thực Chiến Team** đáp ứng được luồng chức năng cơ bản nhưng bố cục còn đơn điệu: thiếu thanh điều hướng nhanh (Navbar), phần Hero chưa làm nổi bật năng lực và quy trình thực chiến của đội ngũ 4 vai trò (`PM`, `BA`, `FE`, `BE`), thẻ thành viên và modal chi tiết còn thiếu chiều sâu thị giác, cũng như chưa có thao tác tiện ích như sao chép nhanh email liên hệ.

## Target user
- **Đối tác / Khách hàng / Nhà tuyển dụng:** Cần ấn tượng chuyên nghiệp ngay từ màn hình đầu tiên, hiểu nhanh quy trình làm việc của team và dễ dàng xem hồ sơ chi tiết + liên hệ.

## Success metrics
| Metric | Baseline | Target |
|--------|----------|--------|
| Thời gian nắm bắt thông tin team & quy trình | Chưa có mục quy trình trên trang | < 10 giây qua Hero Bento + Workflow Strip |
| Tỷ lệ tương tác với hồ sơ thành viên & liên hệ | Chưa có nút copy nhanh | 100% thành viên có nút xem chi tiết + copy email 1 chạm trong modal |
| Điểm kiểm tra tự động (Typecheck + Unit/UI Tests + Build) | 4/4 tests pass | 100% tests mới + cũ pass, 0 lỗi TypeScript/Build |

## MVP scope — the core journey
**Core Journey:** Khách truy cập mở trang → định hướng qua **Sticky Navbar** → xem **Hero Editorial + Team Capability Metrics** → nắm quy trình 4 bước (**Workflow Section**) → lọc thành viên theo vai trò (**Segmented Role Filter**) → xem **Member Cards** có phân cấp thị giác theo vai trò → mở **Member Detail Modal** xem kinh nghiệm dạng timeline, dự án tiêu biểu và nhấn/sao chép Email liên hệ.

### User Stories
**Story 1 (Navigation & Hero):** As a visitor, I want a sticky navigation bar and an informative hero section with key team metrics so that I immediately understand who AI Thực Chiến Team is and jump to any section.
**Acceptance criteria:**
- [ ] Có thanh điều hướng cố định (Navbar) với logo thương hiệu và các liên kết neo (`Tổng quan`, `Quy trình`, `Đội ngũ`, `Liên hệ`).
- [ ] Hero hiển thị rõ tên team, thông điệp giá trị, CTA chính `#team-members`, CTA liên hệ và khối tóm tắt 4 năng lực cốt lõi.

**Story 2 (Workflow Showcase):** As a visitor, I want to see the team's 4-step delivery workflow (`Product & BA` → `Contract-First` → `FE & BE Song song` → `QA & Bàn giao`) so that I trust the team's engineering discipline.
**Acceptance criteria:**
- [ ] Hiển thị mục Quy trình làm việc với 4 bước rõ ràng, responsive trên mobile và desktop.

**Story 3 (Enhanced Team Grid, Modal & Quick Copy):** As a visitor, I want role-themed member cards, a rich detail modal with timeline experience, and a 1-click copy email button so that contacting a member is effortless.
**Acceptance criteria:**
- [ ] Thẻ thành viên có dấu ấn màu sắc riêng theo từng vai trò (`PM`, `BA`, `FE`, `BE`), giữ nguyên nút `Xem chi tiết`.
- [ ] Bộ lọc vai trò hoạt động mượt mà với 5 nút (`Tất cả (All)`, `PM`, `BA`, `FE`, `BE`) và hiển thị số lượng thành viên đang hiển thị.
- [ ] Modal chi tiết hiển thị kinh nghiệm dạng timeline, dự án tiêu biểu, nút **Sao chép email** có phản hồi trạng thái (`Đã sao chép`), hỗ trợ phím `Escape` và click nền để đóng.

## Out of scope
- Đổi API contract `/api/v1/members` ở Backend (giữ nguyên 100% contract hiện tại).
- Thêm backend database hoặc trang Admin CMS.
