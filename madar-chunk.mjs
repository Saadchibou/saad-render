import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { openRenderSession } from './madar/scripts/lib/browser-render.mjs';

// part -> [name, project, totalFrames, chunkIndex, chunkCount]
const TABLE = [];
function add(name, project, seconds, chunks) {
  const total = Math.round(seconds * 30);
  for (let i = 0; i < chunks; i++) TABLE.push([name, project, total, i, chunks]);
}
add('constantinople-hook', 'madar/examples/constantinople-hook-ar/project.json', 12, 3);
add('babylon-investigation', 'madar/examples/babylon-investigation-ar/project.json', 35, 8);
add('yarmouk', 'madar/examples/yarmouk-ar/project.json', 37, 9);

const part = parseInt(process.argv[2], 10);
const [name, projectPath, totalFrames, idx, count] = TABLE[part];
const start = Math.floor((idx * totalFrames) / count);
const end = Math.floor(((idx + 1) * totalFrames) / count);
console.log(`part ${part}: ${name} frames ${start}-${end - 1} of ${totalFrames}`);

const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
const session = await openRenderSession(project);
console.log('duration', session.totalDuration, 'scenes', session.sceneCount, 'errors', session.errors);

fs.mkdirSync('out', { recursive: true });
const outMp4 = path.resolve(`out/${name}-chunk${idx}.mp4`);
const ff = spawn('ffmpeg', [
  '-y', '-f', 'image2pipe', '-vcodec', 'png', '-r', '30', '-i', 'pipe:0',
  '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outMp4
], { stdio: ['pipe', 'ignore', 'pipe'] });
let ffErr = '';
ff.stderr.on('data', d => { ffErr += d.toString(); });

try {
  for (let f = start; f < end; f++) {
    const png = await session.captureFrame(f / 30);
    if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - start) % 30 === 0) console.log(`frame ${f - start + 1}/${end - start}`);
  }
  ff.stdin.end();
} finally {
  await session.close();
}
const code = await new Promise(r => ff.on('close', r));
if (code !== 0) { console.error(ffErr.slice(-1500)); process.exit(1); }
console.log('DONE', outMp4, fs.statSync(outMp4).size);
