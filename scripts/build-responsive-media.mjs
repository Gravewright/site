// Optional authoring step: cwebp creates delivery copies, never replaces original media.
// Requires the local libwebp cwebp executable. Ordinary builds use committed outputs.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve,dirname,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const media=JSON.parse(await readFile(resolve(root,'content/media.json'),'utf8'));
const records=[];
await mkdir(resolve(root,'assets/images/responsive'),{recursive:true});
for(const item of media.filter(m=>['table','builder','campaign','procedural-040'].includes(m.id))){
  item.responsive={};
  for(const [locale,source] of Object.entries(item.files || {en:item.file,pt:item.file})){
    const variants=[];
    for(const width of (item.id==='table'?[640,960,1280,1920]:[640,1280,1920]).filter(w=>w<=item.width)){
      const file=`assets/images/responsive/${basename(source,'.webp')}-${width}.webp`;
      execFileSync('cwebp',['-quiet','-q','85','-m','6','-resize',String(width),'0',resolve(root,source),'-o',resolve(root,file)]);
      variants.push({file,width});
      const bytes=await readFile(resolve(root,file));
      if(!records.some(r=>r.file===file))records.push({file,source,width,height:Math.round(width*item.height/item.width),bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),sourceSha256:createHash('sha256').update(await readFile(resolve(root,source))).digest('hex')});
    }
    item.responsive[locale]=variants;
  }
}
const video=media.find(m=>m.id==='session');
video.posterPreview=`assets/images/responsive/${basename(video.poster,'.webp')}-1280.webp`;
execFileSync('cwebp',['-quiet','-q','85','-m','6','-resize','1280','0',resolve(root,video.poster),'-o',resolve(root,video.posterPreview)]);
const posterBytes=await readFile(resolve(root,video.posterPreview));
records.push({file:video.posterPreview,source:video.poster,width:1280,height:720,bytes:posterBytes.length,sha256:createHash('sha256').update(posterBytes).digest('hex'),sourceSha256:createHash('sha256').update(await readFile(resolve(root,video.poster))).digest('hex')});
await writeFile(resolve(root,'content/media.json'),JSON.stringify(media,null,2)+'\n');
await writeFile(resolve(root,'assets/images/responsive/provenance.json'),JSON.stringify({encoder:execFileSync('cwebp',['-version'],{encoding:'utf8'}).trim(),settings:'WebP quality 85, method 6, proportional resize; no crop, recoloring or UI edits. Full originals remain linked.',records},null,2)+'\n');
console.log(`Prepared ${records.length} responsive delivery copies.`);
