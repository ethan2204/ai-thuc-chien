import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import HomePage from "@/app/page";
import type { Member } from "@/lib/members/schema";

const MOCK_MEMBERS: Member[] = [
  {
    id: "pm-nguyen-duc-tuan",
    name: "Nguyễn Đức Tuấn",
    role: "PM",
    avatarUrl: "/avatars/pm.svg",
    shortBio: "Product/Project Manager điều phối phạm vi MVP.",
    skills: ["Product Strategy", "Sprint Planning"],
    experience: [
      {
        title: "Product / Project Manager",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description: "Chốt phạm vi MVP và điều phối tiến độ.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description: "Website giới thiệu team 4 thành viên.",
        techStack: ["Next.js", "TypeScript"],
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
    shortBio: "Business Analyst chuẩn hóa User Story và AC.",
    skills: ["Requirements Analysis", "SRS/PRD"],
    experience: [
      {
        title: "Business Analyst",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description: "Phân tích yêu cầu nghiệp vụ.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description: "Đặc tả SRS và bộ AC1-AC5.",
        techStack: ["SRS", "OpenAPI"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
    },
  },
  {
    id: "fe-team-member",
    name: "Lê Hoàng Nam",
    role: "FE",
    avatarUrl: "/avatars/fe.svg",
    shortBio: "Frontend Developer xây dựng giao diện responsive.",
    skills: ["Next.js", "React", "TypeScript"],
    experience: [
      {
        title: "Frontend Developer",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description: "Dựng UI Next.js + Tailwind.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description: "Giao diện giới thiệu team.",
        techStack: ["Next.js", "Tailwind CSS"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
    },
  },
  {
    id: "be-team-member",
    name: "Phạm Quốc Bảo",
    role: "BE",
    avatarUrl: "/avatars/be.svg",
    shortBio: "Backend Developer cung cấp REST API ổn định.",
    skills: ["TypeScript", "REST API", "Zod"],
    experience: [
      {
        title: "Backend Developer",
        organization: "AI Thực Chiến Team",
        period: "2026 - Hiện tại",
        description: "Xây dựng API thành viên.",
      },
    ],
    featuredProjects: [
      {
        name: "Profile Website Giới Thiệu Team",
        description: "Backend REST API.",
        techStack: ["TypeScript", "Node.js"],
      },
    ],
    contacts: {
      email: "legiahuya1.c3hn2021@gmail.com",
    },
  },
];

describe("Team Website UI (#3, #4, #5, #6)", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        const roleMatch = url.match(/role=([^&]+)/);
        const role = roleMatch ? decodeURIComponent(roleMatch[1]) : null;
        const filtered =
          !role || role === "All"
            ? MOCK_MEMBERS
            : MOCK_MEMBERS.filter((m) => m.role === role);

        return new Response(
          JSON.stringify({ members: filtered, total: filtered.length }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        );
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders Hero section with CTA and loads all 4 team members from API", async () => {
    render(<HomePage />);

    expect(
      screen.getByRole("navigation", { name: /Điều hướng chính/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /AI Thực Chiến Team/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Xem đội ngũ/i })
    ).toHaveAttribute("href", "#team-members");
    expect(
      screen.getByRole("heading", { name: /Quy trình thực chiến/i })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuấn")).toBeInTheDocument();
      expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
      expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
      expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
    });
  });

  it("filters members by role when clicking Role Filter buttons", async () => {
    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuấn")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "FE" }));

    await waitFor(() => {
      expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
      expect(screen.queryByText("Nguyễn Đức Tuấn")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Tất cả (All)" }));

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuấn")).toBeInTheDocument();
      expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
    });
  });

  it("opens Member Detail modal, copies email, and closes it with Escape key", async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuấn")).toBeInTheDocument();
    });

    const detailButtons = screen.getAllByRole("button", {
      name: /Xem chi tiết/i,
    });
    fireEvent.click(detailButtons[0]!);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText(/Kinh nghiệm làm việc/i)).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /legiahuya1\.c3hn2021@gmail\.com/i })
    ).toBeInTheDocument();

    const copyBtn = within(dialog).getByRole("button", { name: /Sao chép email/i });
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith("legiahuya1.c3hn2021@gmail.com");
      expect(within(dialog).getByText(/Đã sao chép/i)).toBeInTheDocument();
    });

    fireEvent.keyDown(window, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("shows friendly error state and retries successfully", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error("Network failure"))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ members: MOCK_MEMBERS, total: 4 }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      );
    vi.stubGlobal("fetch", fetchMock);

    render(<HomePage />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/Không thể tải danh sách thành viên/i);

    fireEvent.click(screen.getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuấn")).toBeInTheDocument();
    });
  });
});
