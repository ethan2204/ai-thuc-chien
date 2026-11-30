import { RoleFilter } from "./schema";

export const ROLE_FILTERS: readonly { value: RoleFilter; label: string }[] = [
  { value: "All", label: "Tất cả (All)" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];
