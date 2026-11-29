import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdir,readFile,stat} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
const root=resolve(import.meta.dirname,'../dist');
async function files(dir){const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,e.name);if(e.isDirectory())result.push(...await files(p));else result.push(p);}return result;}
test('all static JS imports resolve inside the deployment',async()=>{for(const path of (await files(root)).filter(x=>x.endsWith('.mjs'))){const source=await readFile(path,'utf8');const refs=[...source.matchAll(/(?:from\s*|import\s*\(?)["'](\.\.?\/[^"']+)["']/g)].map(x=>x[1]);for(const ref of refs){const target=resolve(dirname(path),ref);assert.ok(target.startsWith(root+'/'));assert.ok((await stat(target)).isFile(),`${path}: ${ref}`);}}});
test('entrypoints stay relative for GitHub Pages subpaths',async()=>{const html=await readFile(resolve(root,'index.html'),'utf8');assert.ok(html.includes('src="./app.mjs"'));assert.ok(html.includes('href="./styles.css"'));assert.ok(!html.includes('src="/'));});
