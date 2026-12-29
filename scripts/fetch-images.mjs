import fs from 'node:fs';
import path from 'node:path';

const outDir = 'C:/Users/Dell/pinveen/public/pins';
fs.mkdirSync(outDir, { recursive: true });

const pinUrls = JSON.parse(fs.readFileSync('C:/Users/Dell/pinveen/rea-evidence/pin-image-urls.json','utf8'));
const unsplashIds = [
  'photo-1616486338812-3dadae4b4ace','photo-1600210492486-724fe5c67fb0','photo-1618221195710-dd6b41faaea6','photo-1586023492125-27b2c045efd7','photo-1567016432779-094069958ea5','photo-1555041469-a586c61ea9bc','photo-1615873968403-89e068629265','photo-1615529182904-14819c35db37',
  'photo-1565299624946-b28f40a0ae38','photo-1546069901-ba9599a7e63c','photo-1488477181946-6428a0291777','photo-1512621776951-a57141f2eefd','photo-1551024506-0bccd828d307','photo-1567620905732-2d1ec7ab7445','photo-1490645935967-10de6ba17061','photo-1476224203421-9ac39bcb3327',
  'photo-1483985988355-763728e1935b','photo-1490481651871-ab68de25d43d','photo-1515886657613-9f3515b0c78f','photo-1485968579580-b6d095142e6e','photo-1539109136881-3be0616acf4b','photo-1509631179647-0177331693ae','photo-1529139574466-a303027c1d8b','photo-1469334031218-e382a71b716b',
  'photo-1596462502278-27bfdc403348','photo-1522335789203-aabd1fc54bc9','photo-1512496015851-a90fb38ba796','photo-1487412947147-5cebf100ffc2',
  'photo-1507525428034-b723cf961d3e','photo-1476514525535-07fb3b4ae5f1','photo-1501785888041-af3ef285b470','photo-1499856871958-5b9627545d1a','photo-1533105079780-92b9be482077','photo-1469854523086-cc02fe5d8800',
  'photo-1541961017774-22349e4a1262','photo-1513364776144-60967b0f800f','photo-1494438639946-1ebd1d20bf85','photo-1503602642458-232111445657',
  'photo-1499750310107-5fef28a66643','photo-1455390582262-044cdead277a','photo-1516979187457-637abb4f9353',
  'photo-1452860606245-08befc0ff44b','photo-1513519245088-0e12902e5a38','photo-1528459801416-a9e53bbf4e17',
  'photo-1485955900006-10f4d324d411','photo-1416879595882-3373a0480b5b','photo-1441974231531-c6227db76b6e','photo-1470252649378-9c29740c9fa8',
  'photo-1519741497674-611481863552','photo-1511285560929-80b456fea0bc','photo-1520854221256-17451cc331bf',
  'photo-1487958449943-2429e8be8625','photo-1511818966892-d7d671e672a2','photo-1518005020951-eccb494ad742',
  'photo-1544367567-0f2fcb009e0b','photo-1506126613408-eca07ce68773'
];
const jobs = pinUrls.map((url,i)=>({ name:'pin-'+String(i+1).padStart(3,'0')+'.jpg', url, headers:{ Referer:'https://www.pinterest.com/', 'User-Agent':'Mozilla/5.0' }, source:'pinterest-rea' }));
for (const id of unsplashIds) jobs.push({ name:'pin-'+String(jobs.length+1).padStart(3,'0')+'.jpg', url:'https://images.unsplash.com/'+id+'?w=736&q=82&fit=crop&auto=format&fm=jpg', headers:{ 'User-Agent':'Mozilla/5.0' }, source:'unsplash' });

function jpegSize(buf){
  let i=2;
  while(i<buf.length-9){
    if(buf[i]!==0xff){i++;continue;}
    const marker=buf[i+1];
    if(marker===0xd8||marker===0xd9||marker===0x01||(marker>=0xd0&&marker<=0xd7)){i+=2;continue;}
    const len=buf.readUInt16BE(i+2);
    if(marker>=0xc0&&marker<=0xcf&&marker!==0xc4&&marker!==0xc8&&marker!==0xcc){
      return {h:buf.readUInt16BE(i+5),w:buf.readUInt16BE(i+7)};
    }
    i+=2+len;
  }
  return {w:600,h:800};
}

let ok=0, fail=0;
const results=[];
const concurrency=12;
let cursor=0;
async function worker(){
  while(cursor<jobs.length){
    const job=jobs[cursor++];
    try{
      const r=await fetch(job.url,{headers:job.headers,signal:AbortSignal.timeout(20000)});
      if(!r.ok) throw new Error('HTTP '+r.status);
      const buf=Buffer.from(await r.arrayBuffer());
      if(buf.length<3000) throw new Error('too small');
      const dims=jpegSize(buf);
      fs.writeFileSync(path.join(outDir,job.name),buf);
      results.push({file:job.name, w:dims.w, h:dims.h, source:job.source});
      ok++;
    }catch(e){ fail++; console.log('FAIL',job.name,job.url,e.message); }
  }
}
await Promise.all(Array.from({length:concurrency},worker));
fs.writeFileSync('C:/Users/Dell/pinveen/src-data-images.json',JSON.stringify(results,null,2));
console.log('DONE ok='+ok+' fail='+fail);
