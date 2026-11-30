import { Member, MemberSchema, RoleFilter, RoleSchema } from "./schema";

const RAW_TEAM_MEMBERS: Member[] = [
  {
    id: "pm-nguyen-duc-tuan",
    name: "Nguyễn Đức Tuấn",
    role: "PM",
    avatarUrl: "/avatars/pm.svg",
    shortBio:
      "Product/Project Manager điều phối phạm vi MVP, timeline và chất lượng bàn giao sản phẩm.",
    skills: [
      "Product Strategy",
      "Sprint Planning",
      "Agile/Scrum",
      "Stakeholder Alignment",
    ],
    experience: [
      {
        title: "Product / Project Manager",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description:
          "Chốt phạm vi MVP, ước lượng timeline và điều phối tiến độ giữa BA, FE, BE.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description:
          "Website giới thiệu tổng quan team và hồ sơ chi tiết 4 thành viên (PM, BA, FE, BE) với dữ liệu động từ API.",
        techStack: ["GitHub Projects", "Open SDLC", "Next.js", "TypeScript API"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
      linkedin: "https://linkedin.com/in/ethan2204",
      github: "https://github.com/ethan2204",
    },
  },
  {
    id: "ba-team-member",
    name: "Trần Minh Anh",
    role: "BA",
    avatarUrl: "/avatars/ba.svg",
    shortBio:
      "Business Analyst chuẩn hóa User Story, Acceptance Criteria và làm rõ yêu cầu nghiệp vụ với Stakeholder.",
    skills: [
      "Requirements Analysis",
      "SRS/PRD",
      "User Stories",
      "Acceptance Criteria",
    ],
    experience: [
      {
        title: "Business Analyst",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description:
          "Phân tích yêu cầu nghiệp vụ, chuẩn hóa bộ AC1-AC5 và chốt các câu hỏi mở Q1-Q3 cho dự án.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description:
          "Đặc tả SRS, luồng lọc theo vai trò và cấu trúc hồ sơ chi tiết thành viên.",
        techStack: ["SRS", "User Story Mapping", "OpenAPI Contract"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
      linkedin: "https://linkedin.com/in/ethan2204",
      github: "https://github.com/ethan2204",
    },
  },
  {
    id: "fe-team-member",
    name: "Lê Hoàng Nam",
    role: "FE",
    avatarUrl: "/avatars/fe.svg",
    shortBio:
      "Frontend Developer xây dựng giao diện sạch, responsive và trải nghiệm người dùng mượt mà.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive UI",
    ],
    experience: [
      {
        title: "Frontend Developer",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description:
          "Dựng Hero section, lưới 4 thành viên, bộ lọc vai trò, Modal chi tiết và xử lý Loading/Error states.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description:
          "Giao diện giới thiệu team tối ưu LCP < 2.5s trên cả Desktop và Mobile.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
      linkedin: "https://linkedin.com/in/ethan2204",
      github: "https://github.com/ethan2204",
    },
  },
  {
    id: "be-team-member",
    name: "Phạm Quốc Bảo",
    role: "BE",
    avatarUrl: "/avatars/be.svg",
    shortBio:
      "Backend Developer thiết kế mô hình dữ liệu và cung cấp REST API ổn định, có kiểm thử hợp đồng.",
    skills: [
      "TypeScript",
      "Next.js Route Handlers",
      "REST API",
      "Zod",
      "Contract Testing",
    ],
    experience: [
      {
        title: "Backend Developer",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description:
          "Thiết kế cấu trúc dữ liệu thành viên, xây dựng API GET /api/v1/members và GET /api/v1/members/:id.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description:
          "Backend API phục vụ danh sách, lọc theo vai trò và chi tiết hồ sơ thành viên.",
        techStack: ["TypeScript", "Next.js API", "Zod", "Vitest"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
      linkedin: "https://linkedin.com/in/ethan2204",
      github: "https://github.com/ethan2204",
    },
  },
];

export const TEAM_MEMBERS: readonly Member[] = RAW_TEAM_MEMBERS.map((member) =>
  MemberSchema.parse(member)
);

/**
 * Filter team members by role. Returns all members when role is omitted or "All".
 */
export function filterMembersByRole(role?: string | null): Member[] {
  if (!role || role === "All") {
    return [...TEAM_MEMBERS];
  }
  const parsed = RoleSchema.safeParse(role);
  if (!parsed.success) {
    return [];
  }
  return TEAM_MEMBERS.filter((member) => member.role === parsed.data);
}

/**
 * Look up a single member by slug id.
 */
export function findMemberById(id: string): Member | undefined {
  return TEAM_MEMBERS.find((member) => member.id === id);
}

export const ROLE_FILTERS: readonly { value: RoleFilter; label: string }[] = [
  { value: "All", label: "Tất cả (All)" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];
