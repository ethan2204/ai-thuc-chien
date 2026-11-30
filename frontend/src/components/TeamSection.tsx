"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw, Users } from "lucide-react";
import {
  Member,
  MembersListResponseSchema,
  RoleFilter,
} from "@/lib/members/schema";
import { RoleFilterBar } from "./RoleFilter";
import { MemberCard } from "./MemberCard";
import { MemberDetailModal } from "./MemberDetailModal";

export function TeamSection() {
  const [selectedRole, setSelectedRole] = useState<RoleFilter>("All");
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeMember, setActiveMember] = useState<Member | null>(null);

  const fetchMembers = useCallback(async (role: RoleFilter) => {
    setIsLoading(true);
    setError(null);

    try {
      const query = role === "All" ? "" : `?role=${encodeURIComponent(role)}`;
      const response = await fetch(`/api/v1/members${query}`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rawJson: unknown = await response.json();
      const parsed = MembersListResponseSchema.parse(rawJson);
      setMembers(parsed.members);
    } catch {
      setError(
        "Không thể tải danh sách thành viên từ máy chủ. Vui lòng thử lại."
      );
      setMembers([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchMembers(selectedRole);
  }, [selectedRole, fetchMembers]);

  return (
    <section
      id="team-members"
      aria-labelledby="team-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Đội ngũ cốt lõi</span>
            </div>
            {!isLoading && !error && (
              <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 tabular-nums">
                {members.length} thành viên
              </span>
            )}
          </div>

          <h2
            id="team-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Thành viên dự án (PM · BA · FE · BE)
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            Chọn vai trò để lọc nhanh hoặc nhấn <strong>Xem chi tiết</strong> để
            xem kinh nghiệm, dự án tiêu biểu và thông tin liên hệ.
          </p>
        </div>

        <RoleFilterBar
          selectedRole={selectedRole}
          onSelectRole={setSelectedRole}
        />
      </div>

      {isLoading && (
        <div
          aria-label="Đang tải danh sách thành viên"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-start justify-between">
                <div className="h-16 w-16 rounded-2xl bg-slate-200" />
                <div className="h-6 w-12 rounded-lg bg-slate-200" />
              </div>
              <div className="mt-4 h-5 w-2/3 rounded bg-slate-200" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
              <div className="mt-4 h-3 w-full rounded bg-slate-100" />
              <div className="mt-2 h-3 w-5/6 rounded bg-slate-100" />
              <div className="mt-10 h-11 w-full rounded-xl bg-slate-200" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && error && (
        <div
          role="alert"
          className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 px-6 py-12 text-center"
        >
          <AlertCircle className="h-10 w-10 text-rose-600" aria-hidden="true" />
          <p className="mt-3 text-base font-semibold text-rose-900">{error}</p>
          <button
            type="button"
            onClick={() => void fetchMembers(selectedRole)}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {!isLoading && !error && members.length === 0 && (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center text-sm text-slate-600">
          Không tìm thấy thành viên phù hợp với bộ lọc hiện tại.
        </div>
      )}

      {!isLoading && !error && members.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onSelect={setActiveMember}
            />
          ))}
        </div>
      )}

      <MemberDetailModal
        member={activeMember}
        onClose={() => setActiveMember(null)}
      />
    </section>
  );
}
