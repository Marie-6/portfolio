import {createRequire} from 'module';import fs from 'fs';import {execFileSync} from 'child_process';
const {chromium}=createRequire('/Users/marie/Documents/GitHub/final/lost-traveler/documentation/tools/')('playwright-core');
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--enable-gpu-rasterization','--force-device-scale-factor=2','--hide-scrollbars','--mute-audio','--autoplay-policy=no-user-gesture-required']});
for(const k of [process.argv[2]]){
 const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2});p.on('pageerror',e=>console.log(k,e.message));
 await p.goto('http://127.0.0.1:4555/stage.html?s='+k);await p.evaluate(()=>window.ready);await p.waitForTimeout(400);
 fs.rmSync(k,{recursive:true,force:true});fs.mkdirSync(k);const c=await p.context().newCDPSession(p),F=[];
 c.on('Page.screencastFrame',e=>{const n=`${k}/${String(F.length).padStart(5,'0')}.jpg`;fs.writeFile(n,Buffer.from(e.data,'base64'),()=>{});F.push([n,e.metadata.timestamp]);c.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{})});
 await c.send('Page.startScreencast',{format:'jpeg',quality:93,maxWidth:2880,maxHeight:1800,everyNthFrame:1});
 await p.evaluate(()=>window.run());await c.send('Page.stopScreencast');const end=Date.now()/1000;
 fs.writeFileSync(k+'.txt',F.map(([n,t],i)=>`file '${n}'\nduration ${Math.max(.001,(F[i+1]?.[1]??Math.max(t+.05,end))-t).toFixed(4)}`).join('\n')+`\nfile '${F.at(-1)[0]}'\n`);
 console.log(k,F.length,'frames');await p.close();
}
await b.close();
