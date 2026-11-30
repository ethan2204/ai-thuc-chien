import type { IncomingMessage, ServerResponse } from "node:http";
import { filterMembersByRole, findMemberById } from "./data.js";
import {
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  RoleFilterSchema,
} from "./schema.js";

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(data));
}

export function handleRequest(req: IncomingMessage, res: ServerResponse): void {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname;

  if (pathname === "/health") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (pathname === "/api/v1/members") {
    const roleParam = url.searchParams.get("role");
    if (roleParam !== null && roleParam !== "") {
      const parsedRole = RoleFilterSchema.safeParse(roleParam);
      if (!parsedRole.success) {
        sendJson(res, 400, {
          error: "Invalid role filter. Expected one of: All, PM, BA, FE, BE.",
        });
        return;
      }
    }

    const members = filterMembersByRole(roleParam);
    const payload = MembersListResponseSchema.parse({
      members,
      total: members.length,
    });
    sendJson(res, 200, payload);
    return;
  }

  if (pathname.startsWith("/api/v1/members/")) {
    const id = decodeURIComponent(pathname.slice("/api/v1/members/".length));
    if (!id || id.includes("/")) {
      sendJson(res, 404, { error: "Member not found." });
      return;
    }

    const member = findMemberById(id);
    if (!member) {
      sendJson(res, 404, { error: `Member with id "${id}" not found.` });
      return;
    }

    const payload = MemberDetailResponseSchema.parse({ member });
    sendJson(res, 200, payload);
    return;
  }

  sendJson(res, 404, { error: "Route not found." });
}
