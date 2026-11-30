"use client";

import { ROLE_FILTERS } from "@/lib/members/data";
import { RoleFilter } from "@/lib/members/schema";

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
      className="flex flex-wrap gap-2"
    >
      {ROLE_FILTERS.map((filter) => {
        const isActive = selectedRole === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(filter.value)}
            className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
              isActive
                ? "bg-slate-900 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
