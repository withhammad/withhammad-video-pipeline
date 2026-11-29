// node src/dhikrknit/render.mjs <key> video <out.mp4> | <key> stills <dir> <t1,t2>
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, renderMedia} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const pub = path.join(repo, 'studio/.local/jobs/deen-dhikr/public');
const [key, mode, out, ts] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: pub});
const composition = await selectComposition({serveUrl, id: `DHIKR-${key}`});
if (mode === 'stills') { fs.mkdirSync(out, {recursive: true});
  for (const t of ts.split(',').map(Number)) { await renderStill({serveUrl, composition, output: path.join(out, `${key}_t${t.toFixed(1)}.jpg`), imageFormat: 'jpeg', jpegQuality: 85, frame: Math.round(t * 30)}); }
  console.log('stills'); }
else { await renderMedia({serveUrl, composition, codec: 'h264', outputLocation: out, crf: 18, pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: 4}); console.log('rendered', out); }
