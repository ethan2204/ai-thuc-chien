import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import HomePage from "@/app/page";
import { TEAM_MEMBERS } from "@/lib/members/data";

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
            ? [...TEAM_MEMBERS]
            : TEAM_MEMBERS.filter((m) => m.role === role);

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
      screen.getByRole("heading", { name: /AI Thực Chiến Team/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Xem đội ngũ/i })
    ).toHaveAttribute("href", "#team-members");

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

  it("opens Member Detail modal and closes it with Escape key", async () => {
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
    expect(
      screen.getByText(/Kinh nghiệm làm việc/i)
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /legiahuya1\.c3hn2021@gmail\.com/i })
    ).toBeInTheDocument();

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
          JSON.stringify({ members: [...TEAM_MEMBERS], total: 4 }),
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
