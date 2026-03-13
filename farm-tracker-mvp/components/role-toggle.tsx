"use client";

import { Role } from "@/types";

type Props = {
  role: Role;
  setRole: (value: Role) => void;
};

export function RoleToggle({ role, setRole }: Props) {
  return (
    <div className="segmented" aria-label="Role toggle">
      {(["admin", "agent", "user"] as Role[]).map((item) => (
        <button
          key={item}
          className={role === item ? "on" : ""}
          onClick={() => setRole(item)}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
