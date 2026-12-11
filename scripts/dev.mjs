import { spawn } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const children = [
  spawn(npm, ['run', 'start:dev'], { cwd: 'server', stdio: 'inherit', shell: process.platform === 'win32' }),
  spawn(npm, ['run', 'start'], { cwd: 'client', stdio: 'inherit', shell: process.platform === 'win32' }),
];

const stop = () => {
  for (const child of children) if (!child.killed) child.kill('SIGINT');
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
for (const child of children) child.on('exit', (code) => { if (code && code !== 0) process.exitCode = code; stop(); });
