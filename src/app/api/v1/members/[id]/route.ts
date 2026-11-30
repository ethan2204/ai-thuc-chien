import { NextRequest, NextResponse } from "next/server";
import { findMemberById } from "@/lib/members/data";
import { MemberDetailResponseSchema } from "@/lib/members/schema";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const member = findMemberById(id);

  if (!member) {
    return NextResponse.json(
      { error: `Member with id "${id}" not found.` },
      { status: 404 }
    );
  }

  const payload = MemberDetailResponseSchema.parse({ member });
  return NextResponse.json(payload, { status: 200 });
}
