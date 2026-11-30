import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
await mkdir('results',{recursive:true});
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8000/scenes/cube-orbit.html');
 await page.waitForFunction(()=>typeof window.renderAt==='function');
 const frames=[], fps=24;
 // Keep T01 scene unchanged; use its exposed camera angle for baseline only.
 for(let i=0;i<120;i++){
   const t=i/fps;
   frames.push(await page.evaluate(t=>window.renderAt(t),t));
   await page.screenshot({path:'results/frame-'+String(i).padStart(3,'0')+'.png'});
 }
 await writeFile('results/report.json',JSON.stringify({fps,frames,errors},null,2));
 if(errors.length)throw Error(errors.join('\n'));
 execFileSync('ffmpeg',['-y','-framerate','24','-i','results/frame-%03d.png','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart','results/orbit.mp4'],{stdio:'inherit'});
}finally{await browser.close();}
