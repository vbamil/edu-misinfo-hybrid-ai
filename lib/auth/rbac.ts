import { Role } from "@prisma/client";

export type AppRole = Role;

const roleHierarchy: Record<Role, number> = {
  [Role.ADMIN]: 3,
  [Role.RESEARCHER]: 2,
  [Role.REVIEWER]: 1
};

export function hasRole(userRole: Role | undefined | null, required: Role | Role[]) {
  if (!userRole) return false;
  if (Array.isArray(required)) {
    return required.includes(userRole);
  }
  return roleHierarchy[userRole] >= roleHierarchy[required];
}
