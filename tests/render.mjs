import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const fps=24;
 for(const [name,scene,dof] of [['orbit','cube-orbit',false],['rack-clean','rack-focus',false],['rack-dof','rack-focus',true],['dolly','dolly-zoom',false],['zoom','dolly-zoom',true]]){
  const dir='results/'+name;await mkdir(dir,{recursive:true});
  await page.goto('http://127.0.0.1:8000/scenes/'+scene+'.html');
  await page.waitForFunction(()=>typeof window.renderAt==='function');
  const frames=[];
  for(let i=0;i<120;i++){
   frames.push(await page.evaluate(({t,dof})=>window.renderAt(t,dof),{t:i/fps,dof}));
   await page.screenshot({path:dir+'/frame-'+String(i).padStart(3,'0')+'.png'});
  }
  await writeFile(dir+'/report.json',JSON.stringify({fps,frames,errors},null,2));
  if(errors.length)throw Error(errors.join('\n'));
  execFileSync('ffmpeg',['-y','-framerate','24','-i',dir+'/frame-%03d.png','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',dir+'/'+name+'.mp4'],{stdio:'inherit'});
 }
}finally{await browser.close();}
