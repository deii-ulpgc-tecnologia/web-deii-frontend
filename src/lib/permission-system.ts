import { type Permission } from "@/constants/Permissions";

export const hasPermissions = (perm: Permission, personPerms: string[]) =>
    personPerms.some((v) => v == perm);
