import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './vendor/cube.mjs';
import { shortest } from './axis-search.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (let i=1;i<=10;i++){
  const id='i'+String(i).padStart(3,'0');
  const c=Cube.fromFacelets(readFileSync(join(input,id,'cube.txt'),'utf8').trim());
  if (!c) throw new Error('Invalid facelet string: '+id);
  const answer=shortest(c).map(moveName).join(' ');
  mkdirSync(join(output,id),{recursive:true});
  writeFileSync(join(output,id,'solution.txt'),answer+'\n');
}
