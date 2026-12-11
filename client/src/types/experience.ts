import type { DemoUserId } from '@/state/demo-provider';

export type SocialChallengeKind = 'participation' | 'voting' | 'game' | 'organizer';
export type ExperienceStatus = 'draft' | 'open' | 'upcoming' | 'active' | 'completed' | 'cancelled';
export type SocialChallenge = {
  id: string;
  title: string;
  description: string;
  kind: SocialChallengeKind;
  audience: 'public' | 'friends' | 'invite-only';
  dateTime: string;
  participantLimit: number | null;
  rules: string;
  completionMethod: string;
  organizerId: DemoUserId;
  participants: DemoUserId[];
  declinedUsers: DemoUserId[];
  votes: Record<string, number>;
  options: string[];
  status: ExperienceStatus;
  result: string | null;
  repeatOf?: string;
  circleId?: string;
};

export type DemoCircle = {
  id: string;
  name: string;
  description: string;
  organizerId: DemoUserId;
  members: string[];
};
