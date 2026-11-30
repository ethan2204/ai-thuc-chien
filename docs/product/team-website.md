# PRD: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted
**Owner:** Stakeholder / PM
**GitHub Project:** https://github.com/users/ethan2204/projects/1
**Sprint Umbrella:** #9 · **Source SRS:** [srs-team-website.md](../srs-team-website.md)

## Problem
Đối tác, nhà tuyển dụng và khách hàng tiềm năng hiện chưa có một trang thông tin tập trung, chuyên nghiệp để nắm nhanh năng lực tổng thể của nhóm (4 vai trò cốt lõi: `PM`, `BA`, `FE`, `BE`), xem hồ sơ chi tiết từng thành viên và liên hệ hợp tác. Việc gửi CV rời rạc hoặc giới thiệu thủ công gây mất thời gian và thiếu tính đồng bộ.

## Target user
- **Khách truy cập bên ngoài:** Đối tác, khách hàng tiềm năng, nhà tuyển dụng cần đánh giá năng lực team và liên hệ hợp tác.
- **Đội ngũ nội bộ (PM, BA, FE, BE):** Cần cập nhật thông tin thành viên qua dữ liệu tập trung (API/seed data) mà không phải sửa code giao diện.

## Success metrics
| Metric | Baseline | Target |
|--------|----------|--------|
| Tỷ lệ hoàn thành luồng xem hồ sơ (Hero → Xem chi tiết → Nhấn liên hệ) | unknown — instrument first | ≥ 40% phiên truy cập tương tác xem chi tiết hoặc nhấn liên hệ |
| Thời gian tải trang đầu (LCP Desktop & Mobile) | unknown — instrument first | < 2.5s |
| Độ phủ dữ liệu động từ API | 0% (chưa có web) | 100% thông tin 4 thành viên lấy từ Backend API |

## MVP scope — the core journey
**Core Journey:** Khách truy cập vào trang chủ → xem tổng quan Team (Hero) → nhấn CTA cuộn xuống danh sách 4 thành viên → lọc theo vai trò (`All`/`PM`/`BA`/`FE`/`BE`) → nhấn **Xem chi tiết** một thành viên → xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (Email `legiahuya1.c3hn2021@gmail.com` / LinkedIn / GitHub).

### P0 User Stories (linked to GitHub Issues)
- **#1 (`[SRS-01]`):** Chốt API Contract & Seed Data cho 4 thành viên (`PM`, `BA`, `FE`, `BE`)
- **#2 (`[SRS-02]`):** Xây dựng Backend API lấy danh sách & chi tiết thành viên (`FR-05`)
- **#3 (`[SRS-03]`):** Xây dựng Hero / About Section & bố cục trang chủ (`FR-01`)
- **#4 (`[SRS-04]`):** Xây dựng Team Members Grid & Bộ lọc theo vai trò (`FR-02`, `FR-04`)
- **#5 (`[SRS-05]`):** Xây dựng màn hình/Modal Chi tiết Thành viên (`FR-03`)
- **#7 (`[SRS-07]`):** Kiểm thử E2E Happy Path & Bàn giao MVP

## Later phases
- **P1 (#6 `[SRS-06]`):** Loading skeleton, Error handling + Retry & Responsive Polish (Phase 2 Optimize).
- **P1:** Form gửi tin nhắn liên hệ trực tiếp trên web (nếu stakeholder cần ở phiên bản sau).
- **P1:** Mục **Dự án tiêu biểu của Team** ở cấp độ nhóm.
- **P2:** Trang quản trị (Admin CMS) thay cho seed data.

## Out of scope
- Hệ thống đăng nhập / phân quyền người dùng cuối (không cần cho website giới thiệu công khai).
- Đa ngôn ngữ động hoặc blog/tin tức (tăng độ phức tạp ngoài giá trị cốt lõi MVP).

## Decided
- **Q1 (Liên hệ):** Chỉ hiển thị Gmail liên hệ trực tiếp (`legiahuya1.c3hn2021@gmail.com`) và link LinkedIn/GitHub ở MVP; không làm form gửi tin nhắn. *(Stakeholder confirmed)*
- **Q2 (Dự án tiêu biểu):** Lấy **Profile Website Giới Thiệu Team** làm dự án tiêu biểu mẫu và định hướng mục Dự án tiêu biểu của Team ở P1. *(Stakeholder confirmed)*
- **Q3 (Quản trị dữ liệu):** Dùng dữ liệu mẫu (seed data) dựa trên project hiện tại cho MVP; chưa làm Admin CMS. *(Stakeholder confirmed)*

## Open questions & assumptions
- **Q4 (Technical — tracked on #9 & #2):** Backend API cho `GET /api/v1/members` nên viết bằng **Go** hay **TypeScript**? Default: **Go** (theo chuẩn service của `/architect-design`).
