import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const files = directory => fs.readdirSync(directory,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?files(path.join(directory,entry.name)):[path.join(directory,entry.name)]);
const source=files('src'),assets=files('public');
const code=source.map(file=>fs.readFileSync(file,'utf8')).join('\n');
assert.equal(source.filter(file=>/(?:^|[\\/])page\.tsx$/.test(file)).length,1,'Only the personal trainer page should remain');
assert(!/Rogério|CRP\s|psic[oó]log|psicoterapia|suicidologia|scalio|strata|carol|webflow\.com|wa\.me\/5511958403178/i.test(code),'Previous brand or unrelated content remains');
assert(!/dangerouslySetInnerHTML|jquery|bootstrap\.min|owl\.carousel/i.test(code),'Unused template runtime remains');
const ids=new Set([...code.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]));
for(const match of code.matchAll(/(?:href=|\[['"])["']?#([\w-]+)/g)) assert(ids.has(match[1]),`Missing section: ${match[1]}`);
for(const match of code.matchAll(/\/(?:images|ui|fonts)\/[\w./-]+\.(?:webp|png|svg|jpg|jpeg|woff2?)/g)) assert(fs.existsSync('public'+match[0]),`Missing asset: ${match[0]}`);
for(const file of assets){const url='/'+file.replaceAll('\\','/').replace(/^public\//,'');assert(code.includes(url)||/OFL\.txt$|robots\.txt$/.test(file),`Unused public file: ${file}`);}
assert(!fs.existsSync('design')&&!fs.existsSync('src/features/scalio'),'Obsolete project archive remains');
console.log(`Verified personal trainer site: ${source.length} source files, ${assets.length} local assets, valid section links and no previous brand content.`);
