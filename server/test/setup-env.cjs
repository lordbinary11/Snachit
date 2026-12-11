process.env.NODE_ENV = 'test';
process.env.DATABASE_URL ??= 'postgresql://snachit:test-only@localhost:5432/snachit_test';
process.env.ACCESS_TOKEN_SECRET ??= 'test-only-secret-which-is-at-least-32-characters-long';
