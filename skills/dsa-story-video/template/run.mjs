// Runs the HyperFrames CLI with the project-local FFmpeg and FFprobe on PATH.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import ffmpeg from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';

// Windows can hold both "Path" and "PATH"; merge them into one so ours is not ignored.
const env = { ...process.env };
const pathKeys = Object.keys(env).filter(k => k.toLowerCase() === 'path');
const current = pathKeys.map(k => env[k]).join(path.delimiter);
pathKeys.forEach(k => delete env[k]);
env.PATH = [path.dirname(ffmpeg), path.dirname(ffprobe.path), current].join(path.delimiter);
env.HYPERFRAMES_FFMPEG_PATH = ffmpeg;
env.HYPERFRAMES_FFPROBE_PATH = ffprobe.path;
const r = spawnSync(`npx --yes hyperframes@0.9.98 ${process.argv.slice(2).join(' ')}`, { stdio: 'inherit', shell: true, env });
process.exit(r.status ?? 1);
