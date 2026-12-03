// node src/fajrdoll/render.mjs <ID> video <out> | <ID> stills <dir> <t,..>
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, renderMedia} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const pub = path.join(repo, 'studio/.local/jobs/deen-doll/public');
const [id, mode, out, ts] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: pub});
const composition = await selectComposition({serveUrl, id});
if (mode === 'stills') { fs.mkdirSync(out, {recursive: true});
  for (const t of ts.split(',').map(Number)) await renderStill({serveUrl, composition, output: path.join(out, `${id}_t${String(t.toFixed(1)).padStart(5, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 85, frame: Math.round(t * 30)});
  console.log('stills'); }
else { await renderMedia({serveUrl, composition, codec: 'h264', outputLocation: out, crf: 18, pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: 4, scale: Number(process.env.SCALE || 1)}); console.log('rendered', out); }
