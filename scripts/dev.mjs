import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const API_PORT = Number(process.env.PORT || 4000);

function isPortListening(port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host: '127.0.0.1' });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => {
      resolve(false);
    });
  });
}

async function main() {
  const children = [];
  const serverRunning = await isPortListening(API_PORT);

  if (!serverRunning) {
    const apiProc = spawn(
      process.execPath,
      [path.join(ROOT_DIR, 'server', 'index.mjs')],
      {
        cwd: ROOT_DIR,
        stdio: 'inherit',
      },
    );
    children.push(apiProc);
  } else {
    console.log(`Eagle GFS API already running on http://localhost:${API_PORT}`);
  }

  const viteBin = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
  const viteProc = spawn(process.execPath, [viteBin, ...process.argv.slice(2)], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
  });
  children.push(viteProc);

  const shutdown = (code = 0) => {
    for (const child of children) {
      if (!child.killed) {
        child.kill();
      }
    }
    process.exit(code);
  };

  viteProc.on('exit', (code) => shutdown(code ?? 0));
  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));
}

void main();
