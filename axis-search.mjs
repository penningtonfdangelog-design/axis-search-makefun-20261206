import { candidates } from './vendor/advanced.mjs';
import { Cube, FACES } from './vendor/cube.mjs';
import { initTables, solve } from './vendor/twophase.mjs';

// A sticker is located by its cubie position and its outward normal.
// Face view axes match the URFDLB convention (row and column increasing).
const normals = [[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const right = [[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]];
const down = [[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]];
const stickers = Array.from({length:54}, (_, i) => {
  const f = Math.floor(i/9), row = Math.floor(i%9/3)-1, col = i%3-1;
  return [normals[f], normals[f].map((x,j)=>x+row*down[f][j]+col*right[f][j])];
});
const locations = new Map(stickers.map(([n,p],i)=>[[...n,...p].join(','),i]));

function frame(steps) {
  const rot = (v) => steps === 1 ? [v[2],v[0],v[1]] : steps === 2 ? [v[1],v[2],v[0]] : v;
  const faces = normals.map(n=>normals.findIndex(t=>t.join()===rot(n).join()));
  const indices = stickers.map(([n,p])=>locations.get([...rot(n),...rot(p)].join(',')));
  return {
    moveBack: m => faces.indexOf(Math.floor(m/3))*3+m%3,
    cube: c => {
      if (!steps) return c;
      const s = c.toFacelets();
      const t = new Array(54);
      for (let i=0;i<54;i++) t[indices[i]] = FACES[faces[FACES.indexOf(s[i])]];
      const rotated = Cube.fromFacelets(t.join(''));
      if (!rotated) throw new Error('Invalid rotated cube');
      return rotated;
    }
  };
}
const frames = [0,1,2].map(frame);
function inverse(c) {
  const r=new Cube();
  for(let p=0;p<8;p++){r.cp[c.cp[p]]=p;r.co[c.cp[p]]=(3-c.co[p])%3;}
  for(let p=0;p<12;p++){r.ep[c.ep[p]]=p;r.eo[c.ep[p]]=c.eo[p];}
  return r;
}
const invertMoves = a=>a.slice().reverse().map(m=>m+2-2*(m%3));

export function shortest(c) {
  initTables();
  let best = solve(c, {maxLength:24, first:true, nodes:3_000_000}).moves;
  function keep(candidate) {
    if (candidate && (!best || candidate.length < best.length) && c.clone().apply(candidate).isSolved()) best=candidate;
  }
  if (best?.length === 0) return best;
  const views=frames.flatMap(f=>[false,true].map(inv=>{
    const cube=f.cube(inv?inverse(c):c);
    return {cube, decode: moves=>moves && (inv?invertMoves(moves.map(f.moveBack)):moves.map(f.moveBack))};
  }));
  // Quick first passes obtain a tight upper bound before spending on deeper search.
  for (const v of views) keep(v.decode(solve(v.cube,{maxLength:(best?.length??25)-1,first:true,nodes:260_000}).moves));
  for (const v of views) {
    if (best && best.length <= 12) break;
    keep(v.decode(solve(v.cube,{maxLength:(best?.length??25)-1,nodes:3_600_000}).moves));
  }
  for (const answer of candidates(c.toFacelets(),best?.length??25)) keep(answer);
  if (!best || !c.clone().apply(best).isSolved()) throw new Error('No verified solution');
  return best;
}
