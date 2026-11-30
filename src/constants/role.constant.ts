export const ROLES = {
    ADMIN: 'ADMIN',
    MEMBER: 'MEMBER'
} as const
export type RolesType = keyof typeof ROLES;