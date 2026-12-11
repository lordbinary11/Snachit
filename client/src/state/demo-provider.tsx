import { createContext, useCallback, useContext, useMemo, useState, type PropsWithChildren } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import type { DemoCircle, SocialChallenge } from '@/types/experience';

export type DemoUserId = 'maya' | 'nina' | 'leo';
export type RequestStatus = 'pending' | 'accepted' | 'declined';
export type DemoMessage = { id: string; senderId: DemoUserId; recipientId: DemoUserId; text: string; time: string; read: boolean };
type DemoState = {
  userId: DemoUserId;
  requestStatus: RequestStatus | null;
  requestMessage: string;
  crownHolder: 'Maya Chen' | 'Leo Martins';
  crownStatus: 'held' | 'vacant' | 'disputed';
  liveMatchStatus: 'scheduled' | 'live' | 'ended';
  hasJoinedOpen: boolean;
  challengeStatus: 'pending' | 'accepted' | 'declined';
  challengeGame: string;
  challengeRecipient: DemoUserId;
  communityCrownTitle: string;
  communityCrownRules: string;
  communityHolder: string;
  communityJoined: boolean;
  posts: string[];
  personalSnatches: { title: string; description: string; enabled: boolean }[];
  notifications: string[];
  messages: DemoMessage[];
  postLikes: Record<string, DemoUserId[]>;
  postReposts: Record<string, DemoUserId[]>;
  savedPostIds: Record<string, DemoUserId[]>;
  postComments: Record<string, { id: string; authorId: DemoUserId; text: string }[]>;
  challenges: SocialChallenge[];
  circles: DemoCircle[];
  rivalry: { mayaWins: number; leoWins: number; draws: number; results: ('Maya' | 'Leo' | 'Draw')[] };
  setUserId: (id: DemoUserId) => void;
  submitRequest: (message: string) => void;
  respondToRequest: (accepted: boolean) => void;
  joinOpen: () => void;
  finishCrownFinal: (mayaWins: boolean) => void;
  respondToChallenge: (accepted: boolean) => void;
  sendChallenge: (game: string, recipient: DemoUserId) => void;
  createCommunityCrown: (title: string, rules: string) => void;
  joinCommunityCrown: () => void;
  transferCommunityCrown: () => void;
  addPost: (post: string) => void;
  createPersonalSnatch: (title: string, description: string) => void;
  togglePersonalSnatch: (title: string) => void;
  updatePersonalSnatch: (originalTitle: string, title: string, description: string) => void;
  createSocialChallenge: (challenge: Omit<SocialChallenge, 'id' | 'status' | 'participants' | 'declinedUsers' | 'votes' | 'result'>, invited?: DemoUserId[]) => string;
  updateSocialChallenge: (id: string, update: Partial<SocialChallenge>) => void;
  joinSocialChallenge: (id: string) => void;
  declineSocialChallenge: (id: string) => void;
  voteSocialChallenge: (id: string, choice: number) => void;
  completeSocialChallenge: (id: string, result: string) => void;
  repeatSocialChallenge: (id: string) => string | null;
  createCircle: (name: string, description: string, members: DemoUserId[]) => string;
  inviteCircleMembers: (circleId: string, members: DemoUserId[]) => void;
  recordRivalryResult: (winner: 'Maya' | 'Leo' | 'Draw') => void;
  sendMessage: (recipientId: DemoUserId, text: string) => void;
  markMessagesRead: (otherUserId: DemoUserId) => void;
  togglePostLike: (postId: string) => void;
  togglePostRepost: (postId: string) => void;
  togglePostSaved: (postId: string) => void;
  addPostComment: (postId: string, text: string) => void;
  simulateIncomingMessage: () => void;
  seedDemoActivity: () => void;
  advanceDemoActivity: () => void;
  vacateCrown: () => void;
  cycleLiveMatchStatus: () => void;
  reset: () => void;
};

const DemoContext = createContext<DemoState | null>(null);

type DemoData = {
  requestStatus: RequestStatus | null;
  requestMessage: string;
  crownHolder: 'Maya Chen' | 'Leo Martins';
  crownStatus: 'held' | 'vacant' | 'disputed';
  liveMatchStatus: 'scheduled' | 'live' | 'ended';
  hasJoinedOpen: boolean;
  challengeStatus: 'pending' | 'accepted' | 'declined';
  challengeGame: string;
  challengeRecipient: DemoUserId;
  communityCrownTitle: string;
  communityCrownRules: string;
  communityHolder: string;
  communityJoined: boolean;
  posts: string[];
  personalSnatches: { title: string; description: string; enabled: boolean }[];
  notifications: string[];
  messages: DemoMessage[];
  postLikes: Record<string, DemoUserId[]>;
  postReposts: Record<string, DemoUserId[]>;
  savedPostIds: Record<string, DemoUserId[]>;
  postComments: Record<string, { id: string; authorId: DemoUserId; text: string }[]>;
  challenges: SocialChallenge[];
  circles: DemoCircle[];
  rivalry: { mayaWins: number; leoWins: number; draws: number; results: ('Maya' | 'Leo' | 'Draw')[] };
};

const seedChallenges: SocialChallenge[] = [
  { id: 'friday-barricade', title: 'Friday Barricade Night', description: 'A few quick rounds with the Friday Crew. New players welcome.', kind: 'game', audience: 'friends', dateTime: 'Friday · 7:00 PM', participantLimit: 8, rules: 'Best of three friendly games.', completionMethod: 'Game result', organizerId: 'nina', participants: ['nina', 'leo'], declinedUsers: [], votes: {}, options: [], status: 'upcoming', result: null, circleId: 'friday-crew' },
  { id: 'photo-challenge', title: 'Best board-game-night photo', description: 'Share a cozy table, clever setup, or favorite game night moment.', kind: 'voting', audience: 'public', dateTime: '', participantLimit: 20, rules: 'One photo per person. The group votes for a favorite.', completionMethod: 'Community vote', organizerId: 'maya', participants: ['maya', 'nina'], declinedUsers: [], votes: {}, options: ['Maya', 'Nina'], status: 'active', result: null },
];
const seedCircles: DemoCircle[] = [{ id: 'friday-crew', name: 'Friday Crew', description: 'A friendly group for weekly games, snacks, and trying new challenges together.', organizerId: 'nina', members: ['maya', 'nina', 'leo', 'member-4', 'member-5', 'member-6', 'member-7', 'member-8'] }];

const initial: DemoData = {
  requestStatus: null,
  requestMessage: '',
  crownHolder: 'Leo Martins',
  crownStatus: 'held',
  liveMatchStatus: 'scheduled',
  hasJoinedOpen: false,
  challengeStatus: 'pending',
  challengeGame: 'Chess',
  challengeRecipient: 'maya',
  communityCrownTitle: 'The Clubhouse Strategist',
  communityCrownRules: 'First to block both paths wins. Share the result with a board screenshot for community review.',
  communityHolder: 'Sofia Reyes',
  communityJoined: false,
  posts: [],
  personalSnatches: [],
  notifications: [],
  messages: [],
  postLikes: {},
  postReposts: {},
  savedPostIds: {},
  postComments: {},
  challenges: seedChallenges,
  circles: seedCircles,
  rivalry: { mayaWins: 3, leoWins: 2, draws: 1, results: ['Maya', 'Leo', 'Maya', 'Draw', 'Leo', 'Maya'] },
};

export function DemoProvider({ children }: PropsWithChildren) {
  const [userId, setUserId] = useState<DemoUserId>('maya');
  const [data, setData] = useState(initial);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    void AsyncStorage.getItem('snachit.demo-state').then(saved => {
      if (!saved) return;
      const parsed = JSON.parse(saved) as { userId?: DemoUserId; data?: DemoData };
      if (parsed.data) setData({ ...initial, ...parsed.data });
      if (parsed.userId === 'maya' || parsed.userId === 'nina' || parsed.userId === 'leo') setUserId(parsed.userId);
    }).catch(() => undefined).finally(() => setHydrated(true));
  }, []);
  useEffect(() => {
    if (hydrated) void AsyncStorage.setItem('snachit.demo-state', JSON.stringify({ userId, data })).catch(() => undefined);
  }, [hydrated, userId, data]);
  const submitRequest = useCallback((message: string) => setData(v => ({ ...v, requestStatus: 'pending', requestMessage: message, notifications: ['Maya sent you a Snatch My Heart request.', ...v.notifications] })), []);
  const respondToRequest = useCallback((accepted: boolean) => setData(v => ({ ...v, requestStatus: accepted ? 'accepted' : 'declined', notifications: [accepted ? 'Nina accepted Maya’s personal snatch request.' : 'Nina declined Maya’s personal snatch request.', ...v.notifications] })), []);
  const joinOpen = useCallback(() => setData(v => ({ ...v, hasJoinedOpen: true, notifications: ['You entered The Weekly Mind Open. Qualification is separate from the crown final.', ...v.notifications] })), []);
  const finishCrownFinal = useCallback((mayaWins: boolean) => setData(v => ({ ...v, crownHolder: mayaWins ? 'Maya Chen' : 'Leo Martins', crownStatus: 'held', notifications: [mayaWins ? 'Maya Chen won the crown final and is the new Weekly Mind holder.' : 'Leo Martins defended The Weekly Mind crown.', ...v.notifications] })), []);
  const respondToChallenge = useCallback((accepted: boolean) => setData(v => ({ ...v, challengeStatus: accepted ? 'accepted' : 'declined', notifications: [accepted ? 'Your game challenge was accepted.' : 'Your game challenge was declined.', ...v.notifications] })), []);
  const sendChallenge = useCallback((game: string, recipient: DemoUserId) => setData(v => ({ ...v, challengeStatus: 'pending', challengeGame: game, challengeRecipient: recipient, notifications: [`You sent a ${game} challenge to ${recipient}.`, ...v.notifications] })), []);
  const createCommunityCrown = useCallback((title: string, rules: string) => setData(v => ({ ...v, communityCrownTitle: title, communityCrownRules: rules, communityHolder: 'Maya Chen', communityJoined: false, notifications: [`Community crown created: ${title}.`, ...v.notifications] })), []);
  const joinCommunityCrown = useCallback(() => setData(v => ({ ...v, communityJoined: true, notifications: [`You requested entry to ${v.communityCrownTitle}.`, ...v.notifications] })), []);
  const transferCommunityCrown = useCallback(() => setData(v => ({ ...v, communityHolder: v.communityHolder === 'Maya Chen' ? 'Nina Brooks' : 'Maya Chen', communityJoined: false, notifications: [`${v.communityCrownTitle} result verified. Holder updated to ${v.communityHolder === 'Maya Chen' ? 'Nina Brooks' : 'Maya Chen'}.`, ...v.notifications] })), []);
  const addPost = useCallback((post: string) => setData(v => ({ ...v, posts: [post, ...v.posts] })), []);
  const createPersonalSnatch = useCallback((title: string, description: string) => setData(v => ({ ...v, personalSnatches: [{ title, description, enabled: true }, ...v.personalSnatches] })), []);
  const togglePersonalSnatch = useCallback((title: string) => setData(v => ({ ...v, personalSnatches: v.personalSnatches.map(item => item.title === title ? { ...item, enabled: !item.enabled } : item) })), []);
  const updatePersonalSnatch = useCallback((originalTitle: string, title: string, description: string) => setData(v => ({ ...v, personalSnatches: v.personalSnatches.map(item => item.title === originalTitle ? { ...item, title, description } : item) })), []);
  const createSocialChallenge = useCallback((challenge: Omit<SocialChallenge, 'id' | 'status' | 'participants' | 'declinedUsers' | 'votes' | 'result'>, invited: DemoUserId[] = []) => {
    const id = `challenge-${Date.now()}`;
    setData(v => ({ ...v, challenges: [{ ...challenge, id, status: challenge.dateTime ? 'upcoming' : 'open', participants: [challenge.organizerId, ...invited.filter(person => person !== challenge.organizerId)], declinedUsers: [], votes: {}, result: null }, ...v.challenges], notifications: [`Your challenge “${challenge.title}” is ${challenge.dateTime ? 'upcoming' : 'open'}.`, ...v.notifications] }));
    return id;
  }, []);
  const updateSocialChallenge = useCallback((id: string, update: Partial<SocialChallenge>) => setData(v => ({ ...v, challenges: v.challenges.map(challenge => challenge.id === id ? { ...challenge, ...update } : challenge) })), []);
  const joinSocialChallenge = useCallback((id: string) => setData(v => ({ ...v, challenges: v.challenges.map(challenge => challenge.id === id ? { ...challenge, status: challenge.dateTime ? 'upcoming' : 'active', participants: challenge.participants.includes(userId) ? challenge.participants : [...challenge.participants, userId] } : challenge), notifications: [`You joined “${v.challenges.find(challenge => challenge.id === id)?.title ?? 'a challenge'}”.`, ...v.notifications] })), [userId]);
  const declineSocialChallenge = useCallback((id: string) => setData(v => ({ ...v, challenges: v.challenges.map(challenge => challenge.id === id ? { ...challenge, declinedUsers: challenge.declinedUsers.includes(userId) ? challenge.declinedUsers : [...challenge.declinedUsers, userId] } : challenge), notifications: ['You declined a social challenge invitation.', ...v.notifications] })), [userId]);
  const voteSocialChallenge = useCallback((id: string, choice: number) => setData(v => ({ ...v, challenges: v.challenges.map(challenge => challenge.id === id ? { ...challenge, votes: { ...challenge.votes, [userId]: choice } } : challenge) })), [userId]);
  const completeSocialChallenge = useCallback((id: string, result: string) => setData(v => ({ ...v, challenges: v.challenges.map(challenge => challenge.id === id ? { ...challenge, status: 'completed', result } : challenge), notifications: [`A challenge is complete: ${result}`, ...v.notifications] })), []);
  const repeatSocialChallenge = useCallback((id: string) => {
    const current = data.challenges.find(challenge => challenge.id === id);
    if (!current) return null;
    const nextId = `challenge-${Date.now()}`;
    const repeated: SocialChallenge = { ...current, id: nextId, status: current.dateTime ? 'upcoming' : 'open', participants: [current.organizerId], declinedUsers: [], votes: {}, result: null, repeatOf: current.id };
    setData(v => ({ ...v, challenges: [repeated, ...v.challenges], notifications: [`“${current.title}” is back for another round.`, ...v.notifications] }));
    return nextId;
  }, [data.challenges]);
  const createCircle = useCallback((name: string, description: string, members: DemoUserId[]) => {
    const id = `circle-${Date.now()}`;
    setData(v => ({ ...v, circles: [{ id, name, description, organizerId: userId, members: [userId, ...members.filter(member => member !== userId)] }, ...v.circles] }));
    return id;
  }, [userId]);
  const inviteCircleMembers = useCallback((circleId: string, members: DemoUserId[]) => setData(v => ({ ...v, circles: v.circles.map(circle => circle.id === circleId ? { ...circle, members: [...new Set([...circle.members, ...members])] } : circle) })), []);
  const recordRivalryResult = useCallback((winner: 'Maya' | 'Leo' | 'Draw') => setData(v => ({ ...v, rivalry: { mayaWins: v.rivalry.mayaWins + Number(winner === 'Maya'), leoWins: v.rivalry.leoWins + Number(winner === 'Leo'), draws: v.rivalry.draws + Number(winner === 'Draw'), results: [winner, ...v.rivalry.results].slice(0, 8) }, notifications: [`Demo match result recorded: ${winner === 'Draw' ? 'draw' : `${winner} won`}.`, ...v.notifications] })), []);
  const sendMessage = useCallback((recipientId: DemoUserId, text: string) => setData(v => ({ ...v, messages: [...v.messages, { id: `message-${Date.now()}`, senderId: userId, recipientId, text, time: 'Now', read: true }] })), [userId]);
  const markMessagesRead = useCallback((otherUserId: DemoUserId) => setData(v => ({ ...v, messages: v.messages.map(message => message.senderId === otherUserId && message.recipientId === userId ? { ...message, read: true } : message) })), [userId]);
  const togglePostLike = useCallback((postId: string) => setData(v => {
    const current = v.postLikes[postId] ?? [];
    const postLikes = current.includes(userId) ? current.filter(id => id !== userId) : [...current, userId];
    return { ...v, postLikes: { ...v.postLikes, [postId]: postLikes } };
  }), [userId]);
  const togglePostRepost = useCallback((postId: string) => setData(v => {
    const current = v.postReposts[postId] ?? [];
    const postReposts = current.includes(userId) ? current.filter(id => id !== userId) : [...current, userId];
    return { ...v, postReposts: { ...v.postReposts, [postId]: postReposts } };
  }), [userId]);
  const togglePostSaved = useCallback((postId: string) => setData(v => {
    const current = v.savedPostIds[postId] ?? [];
    const savedPostIds = current.includes(userId) ? current.filter(id => id !== userId) : [...current, userId];
    return { ...v, savedPostIds: { ...v.savedPostIds, [postId]: savedPostIds } };
  }), [userId]);
  const addPostComment = useCallback((postId: string, text: string) => setData(v => ({ ...v, postComments: { ...v.postComments, [postId]: [...(v.postComments[postId] ?? []), { id: `comment-${Date.now()}`, authorId: userId, text }] } })), [userId]);
  const simulateIncomingMessage = useCallback(() => {
    const senderId: DemoUserId = userId === 'nina' ? 'maya' : 'nina';
    const text = 'Hey, are you free for a friendly game?';
    setData(v => ({ ...v, messages: [...v.messages, { id: `message-${Date.now()}`, senderId, recipientId: userId, text, time: 'Now', read: false }], notifications: [`New message from ${senderId === 'maya' ? 'Maya Chen' : 'Nina Brooks'}.`, ...v.notifications] }));
  }, [userId]);
  const seedDemoActivity = useCallback(() => setData(v => {
    const id = `challenge-${Date.now()}`;
    const title = 'A friendly game night';
    return { ...v, posts: ['Game night is on. Who is making the first move?', ...v.posts], challenges: [{ id, title, description: 'Bring a friend, pick a board, and play a few relaxed rounds.', kind: 'participation', audience: 'friends', dateTime: '', participantLimit: 8, rules: 'Keep it friendly. Everyone gets a rematch.', completionMethod: 'Organizer confirms', organizerId: userId, participants: [userId], declinedUsers: [], votes: {}, options: [], status: 'open', result: null }, ...v.challenges], notifications: [`A new demo activity was seeded: ${title}.`, ...v.notifications] };
  }), [userId]);
  const advanceDemoActivity = useCallback(() => setData(v => {
    const next = v.challenges.find(item => ['open', 'upcoming', 'active'].includes(item.status));
    if (!next) return { ...v, notifications: ['No open demo activities to advance.', ...v.notifications] };
    const status = next.status === 'active' ? 'completed' : 'active';
    const result = status === 'completed' ? `Completed by ${next.participants.length} participants.` : next.result;
    return { ...v, challenges: v.challenges.map(item => item.id === next.id ? { ...item, status, result } : item), notifications: [`${next.title} moved to ${status}.`, ...v.notifications] };
  }), []);
  const vacateCrown = useCallback(() => setData(v => ({ ...v, crownStatus: 'vacant', notifications: ['The Weekly Mind crown was vacated in the demo controls.', ...v.notifications] })), []);
  const cycleLiveMatchStatus = useCallback(() => setData(v => {
    const liveMatchStatus = v.liveMatchStatus === 'scheduled' ? 'live' : v.liveMatchStatus === 'live' ? 'ended' : 'scheduled';
    return { ...v, liveMatchStatus, notifications: [`Demo live match is now ${liveMatchStatus}.`, ...v.notifications] };
  }), []);
  const reset = useCallback(() => { setUserId('maya'); setData(initial); void AsyncStorage.removeItem('snachit.demo-state').catch(() => undefined); }, []);
  const value = useMemo(() => ({ userId, requestStatus: data.requestStatus, requestMessage: data.requestMessage, crownHolder: data.crownHolder, crownStatus: data.crownStatus, liveMatchStatus: data.liveMatchStatus, hasJoinedOpen: data.hasJoinedOpen, challengeStatus: data.challengeStatus, challengeGame: data.challengeGame, challengeRecipient: data.challengeRecipient, communityCrownTitle: data.communityCrownTitle, communityCrownRules: data.communityCrownRules, communityHolder: data.communityHolder, communityJoined: data.communityJoined, posts: data.posts, challenges: data.challenges, circles: data.circles, rivalry: data.rivalry, personalSnatches: data.personalSnatches, notifications: data.notifications, messages: data.messages, postLikes: data.postLikes, postReposts: data.postReposts, savedPostIds: data.savedPostIds, postComments: data.postComments, setUserId, submitRequest, respondToRequest, joinOpen, finishCrownFinal, respondToChallenge, sendChallenge, createCommunityCrown, joinCommunityCrown, transferCommunityCrown, addPost, createPersonalSnatch, togglePersonalSnatch, updatePersonalSnatch, createSocialChallenge, updateSocialChallenge, joinSocialChallenge, declineSocialChallenge, voteSocialChallenge, completeSocialChallenge, repeatSocialChallenge, createCircle, inviteCircleMembers, recordRivalryResult, sendMessage, markMessagesRead, togglePostLike, togglePostRepost, togglePostSaved, addPostComment, simulateIncomingMessage, seedDemoActivity, advanceDemoActivity, vacateCrown, cycleLiveMatchStatus, reset }), [userId, data, submitRequest, respondToRequest, joinOpen, finishCrownFinal, respondToChallenge, sendChallenge, createCommunityCrown, joinCommunityCrown, transferCommunityCrown, addPost, createPersonalSnatch, togglePersonalSnatch, updatePersonalSnatch, createSocialChallenge, updateSocialChallenge, joinSocialChallenge, declineSocialChallenge, voteSocialChallenge, completeSocialChallenge, repeatSocialChallenge, createCircle, inviteCircleMembers, recordRivalryResult, sendMessage, markMessagesRead, togglePostLike, togglePostRepost, togglePostSaved, addPostComment, simulateIncomingMessage, seedDemoActivity, advanceDemoActivity, vacateCrown, cycleLiveMatchStatus, reset]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('useDemo must be used inside DemoProvider');
  return value;
}
