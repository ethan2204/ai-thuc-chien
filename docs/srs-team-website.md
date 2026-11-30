# SRS — Website Giới Thiệu Team (PM, BA, FE, BE)

**Ngày tạo:** 2026-11-30  
**Trạng thái:** Draft (sẵn sàng đồng bộ lên GitHub Project)  
**Nguồn đầu vào:** `user-story-team-website.md`  
**Phương pháp luận:** `open-sdlc-skills` (`/product-define`, `/architect-design`, `/pm-sprint-delivery`)  
**GitHub Project đích:** https://github.com/users/ethan2204/projects/1/

---

## 1. Tổng quan & Phân tích Sản phẩm (`/product-define`)

### 1.1. Vấn đề (Problem Statement)
Đối tác, nhà tuyển dụng và khách hàng tiềm năng hiện chưa có một trang thông tin tập trung, chuyên nghiệp để nắm nhanh năng lực tổng thể của nhóm (gồm 4 vai trò cốt lõi: `PM`, `BA`, `FE`, `BE`), xem hồ sơ chi tiết từng thành viên và liên hệ hợp tác. Việc gửi CV rời rạc hoặc giới thiệu thủ công gây mất thời gian và thiếu tính đồng bộ.

### 1.2. Đối tượng người dùng (Target User)
- **Khách truy cập bên ngoài:** Đối tác, khách hàng tiềm năng, nhà tuyển dụng cần đánh giá năng lực team và liên hệ hợp tác.
- **Đội ngũ nội bộ (PM, BA, FE, BE):** Cần cập nhật thông tin thành viên qua dữ liệu tập trung (API/seed data) mà không phải sửa code giao diện.

### 1.3. Chỉ số thành công (Success Metrics)
| Chỉ số | Baseline | Mục tiêu (Target) |
| :--- | :--- | :--- |
| Tỷ lệ hoàn thành luồng xem hồ sơ (Hero → Xem chi tiết thành viên → Nhấn link liên hệ) | Chưa đo lường (MVP mới) | ≥ 40% phiên truy cập tương tác xem chi tiết hoặc nhấn liên hệ |
| Thời gian tải trang đầu (LCP trên Desktop & Mobile) | Chưa đo lường | < 2.5 giây |
| Độ phủ dữ liệu động từ API (không hardcode thông tin 4 thành viên) | 0% | 100% thông tin thành viên lấy từ Backend API |

### 1.4. Phạm vi MVP & Phân loại (`/product-define` — Cut Scope)
- **Hành trình cốt lõi (Core Journey):** Khách truy cập vào trang chủ → xem tổng quan Team (Hero) → nhấn CTA cuộn xuống danh sách 4 thành viên → lọc theo vai trò (`All`/`PM`/`BA`/`FE`/`BE`) → nhấn **Xem chi tiết** một thành viên → xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (Email/LinkedIn/GitHub).
- **Giai đoạn sau (Later Phases — P1/P2):**
  - `P1`: Form gửi tin nhắn liên hệ trực tiếp trên web (nếu stakeholder xác nhận cần thay vì chỉ link Email/LinkedIn).
  - `P1`: Mục **Dự án tiêu biểu của Team** ở cấp độ nhóm.
  - `P2`: Trang quản trị (Admin CMS) để tự chỉnh sửa hồ sơ thay cho seed data/DB.
- **Ngoài phạm vi MVP (Out of Scope):**
  - Hệ thống đăng nhập/phân quyền người dùng cuối (không cần cho website giới thiệu công khai).
  - Đa ngôn ngữ động hoặc blog/tin tức (tăng độ phức tạp ngoài giá trị cốt lõi MVP).

### 1.5. Quyết định đã chốt (Decided — Q1, Q2, Q3)
Theo nguyên tắc `/product-define` & `/pm-sprint-delivery`:

| ID | Câu hỏi | Quyết định đã chốt (Stakeholder) |
| :--- | :--- | :--- |
| **Q1** | Có cần form gửi tin nhắn liên hệ trực tiếp trên web hay chỉ hiển thị link Email/LinkedIn? | **Đã chốt:** Chỉ hiển thị Gmail liên hệ trực tiếp (`legiahuya1.c3hn2021@gmail.com`) và link LinkedIn/GitHub ở MVP; không làm form gửi tin nhắn. |
| **Q2** | Có cần thêm mục Dự án tiêu biểu của Team ở phiên bản tiếp theo không? | **Đã chốt:** Lấy **Profile website giới thiệu Team** làm dự án tiêu biểu mẫu cho hồ sơ và định hướng mục Dự án tiêu biểu của Team ở phiên bản tiếp theo (P1). |
| **Q3** | Có cần trang quản trị (Admin) để tự sửa thông tin thành viên ở giai đoạn MVP không? | **Đã chốt:** Dùng **dữ liệu mẫu (seed data)** dựa trên project hiện tại cho giai đoạn MVP; chưa làm Admin CMS. |

---

## 2. Yêu cầu chức năng & Phi chức năng (SRS Requirements)

### 2.1. Yêu cầu chức năng (Functional Requirements)

| Mã | Tên yêu cầu | Mô tả chi tiết | Mapping AC |
| :--- | :--- | :--- | :--- |
| **FR-01** | Khu vực Tổng quan Team (Hero / About Section) | Hiển thị tên team, slogan, mô tả ngắn gọn định hướng làm việc và nút CTA dẫn xuống khu vực danh sách thành viên hoặc liên hệ. | AC1 |
| **FR-02** | Danh sách 4 Thành viên (Team Members Grid) | Hiển thị đầy đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`). Mỗi thẻ gồm: Ảnh đại diện, Họ tên, Vai trò, Bio ngắn, Danh sách kỹ năng nổi bật (Tags), và nút/hành động **Xem chi tiết**. | AC2 |
| **FR-03** | Xem chi tiết Thành viên (Member Detail View) | Khi nhấn vào thẻ hoặc nút **Xem chi tiết**, hiển thị Modal/Drawer hoặc trang chi tiết gồm: thông tin cơ bản + kinh nghiệm làm việc, dự án tiêu biểu đã tham gia, các link liên hệ (LinkedIn, GitHub, Email). | AC2 |
| **FR-04** | Bộ lọc theo Vai trò (Role Filter) | Thanh lọc với các tùy chọn: `All`, `PM`, `BA`, `FE`, `BE`. Chọn vai trò nào sẽ lọc danh sách thành viên tương ứng ngay lập tức (client-side hoặc query param API). | AC3 |
| **FR-05** | Backend API Quản lý Thành viên | Cung cấp REST/JSON API: `GET /api/v1/members` (hỗ trợ filter `?role=PM|BA|FE|BE`) và `GET /api/v1/members/:id` trả về dữ liệu có cấu trúc, kèm seed data cho 4 thành viên (`PM`, `BA`, `FE`, `BE`). | AC4 |
| **FR-06** | Trạng thái Loading, Error & Empty | Khi API đang tải: hiển thị skeleton/loading spinner không vỡ layout. Khi API lỗi/timeout: hiển thị thông báo lỗi thân thiện và nút thử lại (Retry). | AC4 |

### 2.2. Yêu cầu phi chức năng (Non-Functional Requirements)
- **NFR-01 (Responsive):** Hiển thị tốt trên Desktop (lưới 2 hoặc 4 cột) và Mobile (1 cột, dễ cuộn, vùng chạm nút/filter tối thiểu 44x44px).
- **NFR-02 (Hiệu năng):** Tối ưu ảnh đại diện, tải nhanh trên cả desktop và mobile (LCP < 2.5s).
- **NFR-03 (Kiểu dữ liệu & Hợp đồng API):** Mọi boundary giữa Frontend và Backend phải có schema/contract rõ ràng và được kiểm tra kiểu tĩnh (`tsc --noEmit`, `zod` hoặc OpenAPI/Protobuf).
- **NFR-04 (Accessibility):** Đầy đủ `alt` cho ảnh, điều hướng bàn phím cho bộ lọc và Modal/Drawer chi tiết (`Esc` để đóng, focus trap).

---

## 3. Kiến trúc kỹ thuật đề xuất (`/architect-design`)

### 3.1. Thành phần hệ thống & Lựa chọn công nghệ
| Thành phần | Ngôn ngữ / Stack | Lý do lựa chọn | Kiểm tra kiểu trong CI |
| :--- | :--- | :--- | :--- |
| **Frontend Web** | TypeScript + Next.js (React) + Tailwind CSS | Chuẩn stack cho web UI responsive, SSR/tối ưu tải nhanh, ecosystem tốt. | `tsc --noEmit` + `zod` parse API response |
| **Backend API** | Go (hoặc TypeScript BFF nếu ưu tiên 1 ngôn ngữ) | Nhẹ, ổn định, dễ đóng gói Docker, phục vụ REST/JSON nhanh cho danh sách & chi tiết thành viên. | `go vet` / `go build` (hoặc `tsc --noEmit`) |
| **Contract** | OpenAPI / JSON Schema (hoặc `.proto` + grpc-gateway) | Một nguồn sự thật duy nhất giữa FE và BE, tránh lệch schema. | Contract test giữa FE & BE |
| **Triển khai** | Docker + Docker Compose | Đóng gói đồng nhất môi trường dev và deploy. | `docker compose build` |

### 3.2. Mô hình dữ liệu thành viên (Data Contract)
```json
{
  "id": "string (slug, vd: pm-nguyen-van-a)",
  "name": "string",
  "role": "PM | BA | FE | BE",
  "avatarUrl": "string (URL)",
  "shortBio": "string",
  "skills": ["string"],
  "experience": [
    {
      "title": "string",
      "organization": "string",
      "period": "string",
      "description": "string"
    }
  ],
  "featuredProjects": [
    {
      "name": "string",
      "description": "string",
      "techStack": ["string"]
    }
  ],
  "contacts": {
    "email": "string",
    "linkedin": "string (optional URL)",
    "github": "string (optional URL)",
    "portfolio": "string (optional URL)"
  }
}
```

### 3.2.1. Dữ liệu mẫu (Seed Data) dựa trên Project
Dữ liệu mẫu cho 4 thành viên (`PM`, `BA`, `FE`, `BE`) sử dụng email liên hệ `legiahuya1.c3hn2021@gmail.com` và dự án tiêu biểu **Profile Website Giới Thiệu Team**:

```json
[
  {
    "id": "pm-nguyen-duc-tuan",
    "name": "Nguyễn Đức Tuấn",
    "role": "PM",
    "avatarUrl": "/avatars/pm.png",
    "shortBio": "Product/Project Manager điều phối phạm vi MVP, timeline và chất lượng bàn giao sản phẩm.",
    "skills": ["Product Strategy", "Sprint Planning", "Agile/Scrum", "Stakeholder Alignment"],
    "experience": [
      {
        "title": "Product / Project Manager",
        "organization": "AI Thực Chiến Team",
        "period": "2026 - Hiện tại",
        "description": "Chốt phạm vi MVP, ước lượng timeline và điều phối tiến độ giữa BA, FE, BE."
      }
    ],
    "featuredProjects": [
      {
        "name": "Profile Website Giới Thiệu Team",
        "description": "Website giới thiệu tổng quan team và hồ sơ chi tiết 4 thành viên (PM, BA, FE, BE) với dữ liệu động từ API.",
        "techStack": ["GitHub Projects", "Open SDLC", "Next.js", "Go/TS API"]
      }
    ],
    "contacts": {
      "email": "legiahuya1.c3hn2021@gmail.com",
      "linkedin": "https://linkedin.com/in/ethan2204",
      "github": "https://github.com/ethan2204"
    }
  },
  {
    "id": "ba-team-member",
    "name": "Trần Minh Anh",
    "role": "BA",
    "avatarUrl": "/avatars/ba.png",
    "shortBio": "Business Analyst chuẩn hóa User Story, Acceptance Criteria và làm rõ yêu cầu nghiệp vụ với Stakeholder.",
    "skills": ["Requirements Analysis", "SRS/PRD", "User Stories", "Acceptance Criteria"],
    "experience": [
      {
        "title": "Business Analyst",
        "organization": "AI Thực Chiến Team",
        "period": "2026 - Hiện tại",
        "description": "Phân tích yêu cầu nghiệp vụ, chuẩn hóa bộ AC1-AC5 và chốt các câu hỏi mở Q1-Q3 cho dự án."
      }
    ],
    "featuredProjects": [
      {
        "name": "Profile Website Giới Thiệu Team",
        "description": "Đặc tả SRS, luồng lọc theo vai trò và cấu trúc hồ sơ chi tiết thành viên.",
        "techStack": ["SRS", "User Story Mapping", "OpenAPI Contract"]
      }
    ],
    "contacts": {
      "email": "legiahuya1.c3hn2021@gmail.com",
      "linkedin": "https://linkedin.com/in/ethan2204",
      "github": "https://github.com/ethan2204"
    }
  },
  {
    "id": "fe-team-member",
    "name": "Lê Hoàng Nam",
    "role": "FE",
    "avatarUrl": "/avatars/fe.png",
    "shortBio": "Frontend Developer xây dựng giao diện sạch, responsive và trải nghiệm người dùng mượt mà.",
    "skills": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive UI"],
    "experience": [
      {
        "title": "Frontend Developer",
        "organization": "AI Thực Chiến Team",
        "period": "2026 - Hiện tại",
        "description": "Dựng Hero section, lưới 4 thành viên, bộ lọc vai trò, Modal chi tiết và xử lý Loading/Error states."
      }
    ],
    "featuredProjects": [
      {
        "name": "Profile Website Giới Thiệu Team",
        "description": "Giao diện giới thiệu team tối ưu LCP < 2.5s trên cả Desktop và Mobile.",
        "techStack": ["Next.js", "TypeScript", "Tailwind CSS", "Zod"]
      }
    ],
    "contacts": {
      "email": "legiahuya1.c3hn2021@gmail.com",
      "linkedin": "https://linkedin.com/in/ethan2204",
      "github": "https://github.com/ethan2204"
    }
  },
  {
    "id": "be-team-member",
    "name": "Phạm Quốc Bảo",
    "role": "BE",
    "avatarUrl": "/avatars/be.png",
    "shortBio": "Backend Developer thiết kế mô hình dữ liệu và cung cấp REST API ổn định, có kiểm thử hợp đồng.",
    "skills": ["Go", "TypeScript", "REST API", "Docker", "Contract Testing"],
    "experience": [
      {
        "title": "Backend Developer",
        "organization": "AI Thực Chiến Team",
        "period": "2026 - Hiện tại",
        "description": "Thiết kế cấu trúc dữ liệu thành viên, xây dựng API GET /api/v1/members và GET /api/v1/members/:id."
      }
    ],
    "featuredProjects": [
      {
        "name": "Profile Website Giới Thiệu Team",
        "description": "Backend API phục vụ danh sách, lọc theo vai trò và chi tiết hồ sơ thành viên.",
        "techStack": ["Go / Node.js", "OpenAPI", "Docker"]
      }
    ],
    "contacts": {
      "email": "legiahuya1.c3hn2021@gmail.com",
      "linkedin": "https://linkedin.com/in/ethan2204",
      "github": "https://github.com/ethan2204"
    }
  }
]
```

### 3.3. Chiến lược kiểm thử (Test Strategy)
- **Backend:** Unit test cho logic filter theo `role` và validation dữ liệu; Contract test kiểm tra JSON response khớp schema.
- **Frontend:** Unit/Component test (Vitest + React Testing Library) cho Role Filter, Member Card, Member Detail Modal, và các trạng thái Loading/Error.
- **E2E (Happy Path):** Mở trang → kiểm tra Hero + CTA → hiển thị đủ 4 thẻ (`PM`, `BA`, `FE`, `BE`) → lọc theo từng vai trò → mở chi tiết 1 thành viên → kiểm tra link liên hệ trên cả Desktop & Mobile viewport.

---

## 4. Kế hoạch thực thi & Danh sách Task đồng bộ GitHub Project (`/pm-sprint-delivery`)

> **Quy ước nhãn (`_shared/labels.md`):** Mỗi item mang 1 nhãn loại (`epic`, `feature-request`, `docs`), nhãn pha (`phase-1-flow` hoặc `phase-2-optimize`), nhãn kích thước (`size:S`, `size:M`, `size:L`), và `needs-verification` cho các item cần kiểm tra trên môi trường chạy thật.

### Umbrella Epic
- **[EPIC] Sprint 1: MVP Website Giới Thiệu Team (PM, BA, FE, BE)**
  - **Labels:** `epic`, `sprint`
  - **Mục tiêu:** Hoàn thành end-to-end luồng xem thông tin team và hồ sơ chi tiết 4 thành viên lấy dữ liệu động từ Backend API.

### Danh sách Backlog Items (Sẵn sàng đồng bộ lên GitHub Project)

| **#** | **Issue** | **Tiêu đề Item** | **Type & Labels** | **Size** | **Phase** | **Phụ thuộc (`Blocked by`)** | **Tiêu chí chấp nhận (Done Criteria)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `#1` | **Chốt API Contract & Seed Data cho 4 thành viên (PM, BA, FE, BE)** | `enhancement`, `phase-1-flow`, `size:S` | S | Phase 1 (Flow) | `none` | - Định nghĩa xong schema JSON/OpenAPI cho `GET /api/v1/members` và `GET /api/v1/members/:id`.<br>- Có sẵn dữ liệu mẫu chuẩn cho 4 thành viên (`PM`, `BA`, `FE`, `BE`) để FE và BE làm song song. |
| **2** | `#2` | **Xây dựng Backend API lấy danh sách & chi tiết thành viên** | `enhancement`, `phase-1-flow`, `size:M`, `needs-decision` | M | Phase 1 (Flow) | `Blocked by: #1` | - Endpoint `GET /api/v1/members` hỗ trợ lọc `?role=PM\|BA\|FE\|BE` (và trả về tất cả nếu không truyền hoặc `All`).<br>- Endpoint `GET /api/v1/members/:id` trả về chi tiết thành viên hoặc `404` nếu không tồn tại.<br>- Có unit test & contract test pass. |
| **3** | `#3` | **Xây dựng Hero / About Section & bố cục trang chủ** | `enhancement`, `phase-1-flow`, `size:S`, `needs-verification` | S | Phase 1 (Flow) | `none` | - Hiển thị tên team, slogan, mô tả ngắn.<br>- Nút CTA cuộn mượt xuống danh sách thành viên hoặc khu vực liên hệ.<br>- **Verify on dev:** Kiểm tra hiển thị và thao tác CTA trên Desktop & Mobile. |
| **4** | `#4` | **Xây dựng Team Members Grid & Bộ lọc theo vai trò (Role Filter)** | `enhancement`, `phase-1-flow`, `size:M`, `needs-verification` | M | Phase 1 (Flow) | `Blocked by: #1` | - Kết nối API (hoặc mock theo contract #1 khi BE chưa xong) hiển thị đủ 4 thẻ (`PM`, `BA`, `FE`, `BE`) với avatar, tên, role, bio ngắn, tags kỹ năng.<br>- Bộ lọc `All`, `PM`, `BA`, `FE`, `BE` hoạt động chính xác.<br>- **Verify on dev:** Lọc từng role và kiểm tra grid 2/4 cột Desktop, 1 cột Mobile. |
| **5** | `#5` | **Xây dựng màn hình/Modal Chi tiết Thành viên (Member Detail)** | `enhancement`, `phase-1-flow`, `size:M`, `needs-verification` | M | Phase 1 (Flow) | `Blocked by: #1, #4` | - Nhấn vào thẻ hoặc nút **Xem chi tiết** mở Modal/Drawer (hoặc trang chi tiết) hiển thị kinh nghiệm, dự án tiêu biểu và link LinkedIn / GitHub / Email.<br>- Hỗ trợ đóng bằng nút Close hoặc phím `Esc`.<br>- **Verify on dev:** Mở chi tiết từng thành viên và kiểm tra link liên hệ. |
| **6** | `#6` | **Hoàn thiện Loading, Error States & Responsive Polish** | `enhancement`, `phase-2-optimize`, `size:S`, `needs-verification` | S | Phase 2 (Optimize) | `Blocked by: #2, #4, #5` | - Hiển thị Skeleton khi đang gọi API.<br>- Hiển thị thông báo lỗi thân thiện + nút Retry khi API lỗi, không vỡ layout.<br>- Kiểm tra responsive trên Desktop (1280px+) và Mobile (375px). |
| **7** | `#7` | **Kiểm thử E2E Happy Path & Bàn giao MVP** | `enhancement`, `phase-1-flow`, `size:S`, `needs-verification` | S | Phase 1 (Flow) | `Blocked by: #2, #3, #4, #5` | - Chạy E2E toàn luồng từ Hero → Lọc → Xem chi tiết → Link liên hệ trên môi trường tích hợp thật FE + BE.<br>- Chụp ảnh chứng minh các bước trên Desktop & Mobile (`e2e/E2E-REPORT.md`). |
