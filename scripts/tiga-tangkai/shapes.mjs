import { writeFileSync } from 'node:fs';
const m = await import(new URL('../../src/templates/tiga-tangkai/components/grain/shapes.ts', import.meta.url));
const N = +(process.argv[2]||60000);
const out=(name,s)=>{writeFileSync(`/tmp/tiga-tangkai/${name}.place`,s.place);writeFileSync(`/tmp/tiga-tangkai/${name}.facing`,s.facing);writeFileSync(`/tmp/tiga-tangkai/${name}.colour`,s.colour)};
for(const c of m.crops){console.time(c);out(`${c}-stalk`,m.makeStalk(c,N));for(const g of [0,1,2])out(`${c}-pile-${g}`,m.makePile(c,g,N));console.timeEnd(c)}
import { readFileSync } from 'node:fs';
for(const c of m.crops){const r=readFileSync(`/tmp/tiga-tangkai/label-${c}.raw`);const W=380,H=520;out(`${c}-sack`,m.makeSack(N,(u,v)=>{const i=(Math.min(H-1,v*H|0)*W+Math.min(W-1,u*W|0))*4;return r[i+3]>110?[r[i],r[i+1],r[i+2]]:null}))}
