"use client";

import { ROLE_FILTERS } from "@/lib/members/data";
import { RoleFilter } from "@/lib/members/schema";

const ROLE_DOT_COLORS: Record<RoleFilter, string> = {
  All: "bg-teal-400",
  PM: "bg-teal-500",
  BA: "bg-blue-500",
  FE: "bg-violet-500",
  BE: "bg-amber-500",
};

interface RoleFilterProps {
  selectedRole: RoleFilter;
  onSelectRole: (role: RoleFilter) => void;
}

export function RoleFilterBar({
  selectedRole,
  onSelectRole,
}: RoleFilterProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
    >
      {ROLE_FILTERS.map((filter) => {
        const isActive = selectedRole === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(filter.value)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
              isActive
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                isActive ? "bg-teal-400" : ROLE_DOT_COLORS[filter.value]
              }`}
            />
            <span>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
