// node src/toon/render.mjs <outdir> [ids,comma]  — stills as PNG, video slides as MP4
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler'; import {selectComposition, renderStill, renderMedia} from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const pub = path.join(repo, 'studio/.local/jobs/post-DgVUeZ2EXYq/public');
const [out, only] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
const ids = only ? only.split(',') : ['TOON1', 'TOON2', 'TOON3', 'TOON4', 'TOON5', 'TOON6'];
const serveUrl = await bundle({entryPoint: path.join(here, 'entry.tsx'), publicDir: pub});
for (const id of ids) {
  const composition = await selectComposition({serveUrl, id});
  if (composition.durationInFrames <= 1 || id.endsWith('S')) await renderStill({serveUrl, composition, output: path.join(out, `${id}.png`), frame: id.endsWith('S') ? 150 : 0});
  else await renderMedia({serveUrl, composition, codec: 'h264', outputLocation: path.join(out, `${id}.mp4`), crf: 17, pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: 4, muted: true});
  console.log('done', id);
}
