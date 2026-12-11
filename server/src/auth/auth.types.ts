export type AuthenticatedUser = { id: string; email: string; username: string; displayName: string; avatarUrl: string | null; bio: string | null; };
export type AccessPayload = { sub: string; sid: string; };
