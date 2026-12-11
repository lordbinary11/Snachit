import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL ??= 'postgresql://snachit:test-only@localhost:5432/snachit_test';
process.env.ACCESS_TOKEN_SECRET ??= 'test-only-secret-which-is-at-least-32-characters-long';

const [{ Test }, { ValidationPipe }, { AppModule }, { PrismaService }] = await Promise.all([
  import('@nestjs/testing'), import('@nestjs/common'), import('../dist/app.module.js'), import('../dist/prisma/prisma.service.js'),
]);

const users = new Map();
const sessions = new Map();
const findUser = where => [...users.values()].find(user => (where.id && user.id === where.id) || (where.email && user.email === where.email) || (where.username && user.username === where.username));
const prismaMock = {
  user: {
    findFirst: async ({ where }) => (where.OR ?? []).map(findUser).find(Boolean) ?? null,
    findUnique: async ({ where, select }) => {
      const user = findUser(where);
      if (!user) return null;
      return select ? Object.fromEntries(Object.keys(select).filter(key => select[key] && key in user).map(key => [key, user[key]])) : user;
    },
    create: async ({ data }) => {
      if (findUser({ email: data.email }) || findUser({ username: data.username })) throw { code: 'P2002' };
      const user = { id: randomUUID(), ...data, avatarUrl: null, bio: null, status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() };
      users.set(user.id, user);
      return { id: user.id, email: user.email, username: user.username, displayName: user.displayName, avatarUrl: null, bio: null };
    },
    update: async ({ where, data }) => {
      const user = findUser(where);
      if (!user) throw { code: 'P2025' };
      if (data.username && [...users.values()].some(other => other.id !== user.id && other.username === data.username)) throw { code: 'P2002' };
      Object.assign(user, data, { updatedAt: new Date() });
      return user;
    },
  },
  refreshSession: {
    create: async ({ data }) => { const session = { id: randomUUID(), ...data, revokedAt: null }; sessions.set(session.id, session); return session; },
    findUnique: async ({ where, include }) => { const session = sessions.get(where.id); return session && include?.user ? { ...session, user: users.get(session.userId) } : session ?? null; },
    findFirst: async ({ where, include }) => {
      const session = sessions.get(where.id);
      const user = session && users.get(session.userId);
      const valid = session && session.userId === where.userId && session.revokedAt === null && session.expiresAt > where.expiresAt.gt && user?.status === where.user.status;
      return valid && include?.user ? { ...session, user } : valid ? session : null;
    },
    updateMany: async ({ where, data }) => {
      const session = sessions.get(where.id);
      const valid = session && session.tokenHash === where.tokenHash && session.revokedAt === null && (!where.expiresAt || session.expiresAt > where.expiresAt.gt);
      if (!valid) return { count: 0 };
      Object.assign(session, data);
      return { count: 1 };
    },
  },
};

let app;
try {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).overrideProvider(PrismaService).useValue(prismaMock).compile();
  app = moduleRef.createNestApplication();
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
  await app.listen(0, '127.0.0.1');
  const address = app.getHttpServer().address();
  const api = `http://127.0.0.1:${address.port}/api/v1`;
  const post = (path, body) => fetch(`${api}${path}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

  const invalid = await post('/auth/register', { email: 'invalid', username: 'x', displayName: 'Maya', password: 'short' });
  assert.equal(invalid.status, 400, 'invalid registration is rejected');
  const register = (email, username, displayName) => post('/auth/register', { email, username, displayName, password: 'strong-test-password' });
  const mayaResponse = await register('maya@example.com', 'Maya', 'Maya Chen');
  const leoResponse = await register('leo@example.com', 'Leo', 'Leo Martins');
  assert.equal(mayaResponse.status, 201);
  assert.equal(leoResponse.status, 201);
  const maya = await mayaResponse.json();
  const leo = await leoResponse.json();
  const ownProfile = token => fetch(`${api}/users/me`, { headers: { authorization: `Bearer ${token}` } });
  assert.deepEqual(await (await ownProfile(maya.accessToken)).json().then(({ email, displayName }) => ({ email, displayName })), { email: 'maya@example.com', displayName: 'Maya Chen' });
  assert.deepEqual(await (await ownProfile(leo.accessToken)).json().then(({ email, displayName }) => ({ email, displayName })), { email: 'leo@example.com', displayName: 'Leo Martins' });
  assert.equal((await fetch(`${api}/users/me`)).status, 401, 'profile route requires an access token');
  assert.equal((await register('MAYA@example.com', 'maya_other', 'Maya')).status, 409, 'email uniqueness ignores capitalization');

  const login = await post('/auth/login', { username: 'MAYA', password: 'strong-test-password' });
  assert.equal(login.status, 201);
  const session = await login.json();
  assert.equal((await post('/auth/login', { username: 'maya', password: 'wrong-password' })).status, 401);
  const update = await fetch(`${api}/users/me`, { method: 'PATCH', headers: { authorization: `Bearer ${session.accessToken}`, 'content-type': 'application/json' }, body: JSON.stringify({ displayName: 'Maya Updated', bio: 'Good games.' }) });
  assert.deepEqual(await update.json().then(({ displayName, bio }) => ({ displayName, bio })), { displayName: 'Maya Updated', bio: 'Good games.' });

  const refresh = await post('/auth/refresh', { refreshToken: session.refreshToken });
  assert.equal(refresh.status, 201);
  const rotated = await refresh.json();
  assert.notEqual(rotated.refreshToken, session.refreshToken);
  assert.equal((await post('/auth/refresh', { refreshToken: session.refreshToken })).status, 401, 'old refresh token cannot be reused');
  assert.equal((await post('/auth/logout', { refreshToken: rotated.refreshToken })).status, 201);
  assert.equal((await ownProfile(rotated.accessToken)).status, 401, 'logout invalidates the associated access session');
  console.log('HTTP auth check passed: validation, two independent profiles, login, profile update, refresh rotation, reuse rejection, and logout revocation.');
} finally {
  await app?.close();
}
