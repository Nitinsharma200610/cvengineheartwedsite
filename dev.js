// "npm run dev" from the main folder starts the backend and the website together.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const backend = root + 'backend';
const python = `${backend}/.venv/${process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python'}`;

if (!existsSync(python)) {
  console.error('\n✖ Python setup is missing. See README.md, "Run on your laptop".\n');
  process.exit(1);
}

const run = (command, cwd) => spawn(command, { cwd, shell: true, stdio: 'inherit' });
run(`"${python}" run.py --reload`, backend);
run('npm run dev', root + '/frontend');
