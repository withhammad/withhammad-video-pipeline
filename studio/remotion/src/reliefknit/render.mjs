// node src/reliefknit/render.mjs masks [lineId ...] | stills <outDir> <f,f,..> [scale] | video <out.mp4> [scale] | cover <out.jpg> | thumb <out.jpg>
/* global process, console */
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, renderMedia, openBrowser} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), job = path.resolve(here, '../../../.local/jobs/wife-IbsyDXuTF/build');
const [mode, ...a] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: path.join(job, mode === 'masks' ? 'pubmask' : ['cover', 'thumb'].includes(mode) ? 'pubcov' : 'public')});
const br = await openBrowser('chrome');
if (mode === 'masks') {
  const T = JSON.parse(fs.readFileSync(path.join(job, 'text.json'), 'utf8')); fs.mkdirSync(path.join(job, 'masks'), {recursive: true});
  for (const line of T.lines) { if (a.length && !a.includes(line.id)) continue;
    for (let i = 0; i < line.w.length; i++) { const inputProps = {line, only: i};
      const composition = await selectComposition({serveUrl, id: 'MASK', inputProps, puppeteerInstance: br});
      await renderStill({serveUrl, composition, inputProps, output: path.join(job, 'masks', `${line.id}_${i}.png`), imageFormat: 'png', puppeteerInstance: br}); }
    console.log('mask', line.id); }
} else if (mode === 'stills') { const composition = await selectComposition({serveUrl, id: 'RELIEF', puppeteerInstance: br}); fs.mkdirSync(a[0], {recursive: true});
  for (const f of a[1].split(',').map(Number)) await renderStill({serveUrl, composition, frame: f, scale: Number(a[2] ?? .5), imageFormat: 'jpeg', jpegQuality: 90, output: path.join(a[0], `f${String(f).padStart(3, '0')}.jpg`), puppeteerInstance: br});
} else if (mode === 'video') { const composition = await selectComposition({serveUrl, id: 'RELIEF', puppeteerInstance: br});
  await renderMedia({serveUrl, composition, codec: 'h264', outputLocation: a[0], scale: Number(a[1] ?? 1), crf: 14, pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: 4, muted: true, imageFormat: 'jpeg', jpegQuality: 95, puppeteerInstance: br,
    onProgress: ({progress}) => { if (Math.round(progress * 100) % 20 === 0) process.stdout.write(`${Math.round(progress * 100)}% `); }}); console.log('rendered');
} else { const composition = await selectComposition({serveUrl, id: mode === 'cover' ? 'COVER' : 'THUMB', puppeteerInstance: br});
  await renderStill({serveUrl, composition, output: a[0], imageFormat: 'jpeg', jpegQuality: 94, puppeteerInstance: br}); }
await br.close({silent: true}); process.exit(0);
