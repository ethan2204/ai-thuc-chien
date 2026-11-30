"use client";

import { ArrowUpRight } from "lucide-react";
import { Member } from "@/lib/members/schema";

const ROLE_BADGE_STYLES: Record<Member["role"], string> = {
  PM: "bg-teal-50 text-teal-700 border-teal-200",
  BA: "bg-blue-50 text-blue-700 border-blue-200",
  FE: "bg-violet-50 text-violet-700 border-violet-200",
  BE: "bg-amber-50 text-amber-800 border-amber-200",
};

interface MemberCardProps {
  member: Member;
  onSelect: (member: Member) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl border border-slate-100 object-cover"
          />
          <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold tracking-wide ${
              ROLE_BADGE_STYLES[member.role]
            }`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-900">{member.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <ul
          aria-label={`Kỹ năng nổi bật của ${member.name}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelect(member)}
        className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
      >
        <span>Xem chi tiết</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
