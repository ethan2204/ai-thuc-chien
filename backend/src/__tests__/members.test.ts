import { createServer } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { handleRequest } from "../app.js";
import { TEAM_MEMBERS, filterMembersByRole, findMemberById } from "../data.js";
import {
  MemberDetailResponseSchema,
  MembersListResponseSchema,
} from "../schema.js";

describe("Backend Members Contract & Seed Data (#1)", () => {
  it("contains all 4 core roles (PM, BA, FE, BE) with valid schema and email", () => {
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

  it("filters and looks up members accurately", () => {
    expect(filterMembersByRole()).toHaveLength(4);
    expect(filterMembersByRole("All")).toHaveLength(4);
    expect(filterMembersByRole("FE")[0]?.role).toBe("FE");
    expect(filterMembersByRole("UNKNOWN")).toEqual([]);
    expect(findMemberById("pm-nguyen-duc-tuan")?.name).toBe("Nguyễn Đức Tuấn");
    expect(findMemberById("missing")).toBeUndefined();
  });
});

describe("Backend HTTP API (#2)", () => {
  const server = createServer(handleRequest);
  let baseUrl = "";

  beforeAll(async () => {
    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => {
        const addr = server.address();
        if (addr && typeof addr === "object") {
          baseUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it("GET /api/v1/members returns all 4 members", async () => {
    const res = await fetch(`${baseUrl}/api/v1/members`);
    expect(res.status).toBe(200);
    const parsed = MembersListResponseSchema.parse(await res.json());
    expect(parsed.total).toBe(4);
  });

  it("GET /api/v1/members?role=BA filters by BA and rejects invalid role", async () => {
    const okRes = await fetch(`${baseUrl}/api/v1/members?role=BA`);
    expect(okRes.status).toBe(200);
    const parsed = MembersListResponseSchema.parse(await okRes.json());
    expect(parsed.total).toBe(1);
    expect(parsed.members[0]?.role).toBe("BA");

    const badRes = await fetch(`${baseUrl}/api/v1/members?role=INVALID`);
    expect(badRes.status).toBe(400);
  });

  it("GET /api/v1/members/:id returns detail or 404", async () => {
    const okRes = await fetch(`${baseUrl}/api/v1/members/pm-nguyen-duc-tuan`);
    expect(okRes.status).toBe(200);
    const parsed = MemberDetailResponseSchema.parse(await okRes.json());
    expect(parsed.member.id).toBe("pm-nguyen-duc-tuan");

    const notFoundRes = await fetch(`${baseUrl}/api/v1/members/unknown-id`);
    expect(notFoundRes.status).toBe(404);
  });
});
