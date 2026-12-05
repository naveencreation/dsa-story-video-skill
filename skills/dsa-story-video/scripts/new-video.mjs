// Creates a video project from the skill template.
//   node new-video.mjs <target-folder> [--example two-sum] [--link-modules <existing node_modules>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1]; };
const example = opt('--example'), modules = opt('--link-modules');
if (!args[0]) { console.error('usage: node new-video.mjs <target-folder> [--example two-sum] [--link-modules <node_modules>]'); process.exit(1); }
const target = path.resolve(args[0]);
if (fs.existsSync(target) && fs.readdirSync(target).length) { console.error(`refusing to overwrite: ${target} is not empty`); process.exit(1); }
if (example && !fs.existsSync(path.join(skill, 'examples', example))) { console.error(`no example "${example}"`); process.exit(1); }

fs.cpSync(path.join(skill, 'template'), target, { recursive: true });
fs.renameSync(path.join(target, 'gitignore'), path.join(target, '.gitignore'));
if (example) fs.cpSync(path.join(skill, 'examples', example), target, { recursive: true });
const id = path.basename(target).toLowerCase().replace(/[^a-z0-9]+/g, '-');
fs.writeFileSync(path.join(target, 'meta.json'), JSON.stringify({ id, name: id }) + '\n');
if (modules) fs.symlinkSync(path.resolve(modules), path.join(target, 'node_modules'), 'junction');
console.log(`created ${target}\nnext: cd into it${modules ? '' : ', run "npm install"'}, then follow SKILL.md`);
