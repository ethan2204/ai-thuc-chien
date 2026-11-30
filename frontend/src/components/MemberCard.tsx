"use client";

import { ArrowUpRight } from "lucide-react";
import { Member } from "@/lib/members/schema";

const ROLE_STYLES: Record<
  Member["role"],
  {
    badge: string;
    topBar: string;
    ring: string;
    roleTitle: string;
  }
> = {
  PM: {
    badge: "bg-teal-50 text-teal-700 border-teal-200",
    topBar: "from-teal-500 to-emerald-400",
    ring: "ring-teal-500/20",
    roleTitle: "Product / Project Manager",
  },
  BA: {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    topBar: "from-blue-500 to-cyan-400",
    ring: "ring-blue-500/20",
    roleTitle: "Business Analyst",
  },
  FE: {
    badge: "bg-violet-50 text-violet-700 border-violet-200",
    topBar: "from-violet-500 to-fuchsia-400",
    ring: "ring-violet-500/20",
    roleTitle: "Frontend Developer",
  },
  BE: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    topBar: "from-amber-500 to-orange-400",
    ring: "ring-amber-500/20",
    roleTitle: "Backend Developer",
  },
};

interface MemberCardProps {
  member: Member;
  onSelect: (member: Member) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  const styles = ROLE_STYLES[member.role];

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${styles.topBar}`}
      />

      <div>
        <div className="flex items-start justify-between gap-4 pt-1">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            width={64}
            height={64}
            className={`h-16 w-16 rounded-2xl border border-slate-100 object-cover ring-4 ${styles.ring}`}
          />
          <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold tracking-wide ${styles.badge}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
          {member.name}
        </h3>
        <p className="text-xs font-medium text-slate-500">{styles.roleTitle}</p>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <ul
          aria-label={`Kỹ năng nổi bật của ${member.name}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelect(member)}
        className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
      >
        <span>Xem chi tiết</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </article>
  );
}
