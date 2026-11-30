import { NextRequest, NextResponse } from "next/server";
import { filterMembersByRole } from "@/lib/members/data";
import { MembersListResponseSchema, RoleFilterSchema } from "@/lib/members/schema";

export async function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (roleParam !== null && roleParam !== "") {
    const parsedRole = RoleFilterSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        {
          error: "Invalid role filter. Expected one of: All, PM, BA, FE, BE.",
        },
        { status: 400 }
      );
    }
  }

  const members = filterMembersByRole(roleParam);
  const payload = MembersListResponseSchema.parse({
    members,
    total: members.length,
  });

  return NextResponse.json(payload, { status: 200 });
}
