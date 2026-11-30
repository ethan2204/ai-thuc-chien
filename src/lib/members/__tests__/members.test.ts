import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import {
  TEAM_MEMBERS,
  filterMembersByRole,
  findMemberById,
} from "@/lib/members/data";
import {
  MemberDetailResponseSchema,
  MembersListResponseSchema,
} from "@/lib/members/schema";
import { GET as getMembers } from "@/app/api/v1/members/route";
import { GET as getMemberById } from "@/app/api/v1/members/[id]/route";

describe("Members Contract & Seed Data (#1)", () => {
  it("contains all 4 core roles (PM, BA, FE, BE) with valid schema and contact email", () => {
    expect(TEAM_MEMBERS).toHaveLength(4);
    expect(TEAM_MEMBERS.map((m) => m.role)).toEqual(["PM", "BA", "FE", "BE"]);
    for (const member of TEAM_MEMBERS) {
      expect(member.contacts.email).toBe("legiahuya1.c3hn2021@gmail.com");
      expect(
        member.featuredProjects.some((p) =>
          p.name.includes("Profile Website Giới Thiệu Team")
        )
      ).toBe(true);
    }
  });

  it("filters members by role correctly", () => {
    expect(filterMembersByRole()).toHaveLength(4);
    expect(filterMembersByRole("All")).toHaveLength(4);
    expect(filterMembersByRole("PM")).toHaveLength(1);
    expect(filterMembersByRole("BA")[0]?.role).toBe("BA");
    expect(filterMembersByRole("FE")[0]?.role).toBe("FE");
    expect(filterMembersByRole("BE")[0]?.role).toBe("BE");
    expect(filterMembersByRole("UNKNOWN")).toEqual([]);
  });

  it("finds member by id or returns undefined", () => {
    expect(findMemberById("pm-nguyen-duc-tuan")?.name).toBe("Nguyễn Đức Tuấn");
    expect(findMemberById("non-existent-id")).toBeUndefined();
  });
});

describe("Members API Route Handlers (#2)", () => {
  it("GET /api/v1/members returns all 4 members matching contract schema", async () => {
    const req = new NextRequest("http://localhost:3000/api/v1/members");
    const res = await getMembers(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    const parsed = MembersListResponseSchema.parse(json);
    expect(parsed.total).toBe(4);
    expect(parsed.members).toHaveLength(4);
  });

  it("GET /api/v1/members?role=FE filters by FE", async () => {
    const req = new NextRequest("http://localhost:3000/api/v1/members?role=FE");
    const res = await getMembers(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    const parsed = MembersListResponseSchema.parse(json);
    expect(parsed.total).toBe(1);
    expect(parsed.members[0]?.role).toBe("FE");
  });

  it("GET /api/v1/members?role=INVALID returns 400", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/v1/members?role=INVALID"
    );
    const res = await getMembers(req);
    expect(res.status).toBe(400);
  });

  it("GET /api/v1/members/:id returns detail or 404", async () => {
    const okRes = await getMemberById(
      new NextRequest("http://localhost:3000/api/v1/members/pm-nguyen-duc-tuan"),
      { params: Promise.resolve({ id: "pm-nguyen-duc-tuan" }) }
    );
    expect(okRes.status).toBe(200);
    const parsed = MemberDetailResponseSchema.parse(await okRes.json());
    expect(parsed.member.id).toBe("pm-nguyen-duc-tuan");

    const notFoundRes = await getMemberById(
      new NextRequest("http://localhost:3000/api/v1/members/missing"),
      { params: Promise.resolve({ id: "missing" }) }
    );
    expect(notFoundRes.status).toBe(404);
  });
});
