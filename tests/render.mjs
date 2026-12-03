import assert from 'node:assert/strict';
import {channel,orbitPosition,matchedFov,sphereAngularSize} from '../scenes/lib/camera-rig.mjs';
const r=channel(6,4.2,.5,5),a=channel(-Math.PI/3,Math.PI/3,0,5),h=channel(2.6,1.4,0,5);
assert.equal(r(0),6);assert.ok(Math.abs(r(5)-4.2)<1e-12);assert.equal(r(.25),6);
assert.ok(a(.25)>a(0));assert.ok(h(.25)<h(0));
for(const t of [0,1,2,5,2,0]){const p=orbitPosition(t,{angle:a,radius:r,height:h});assert.ok(Math.abs(Math.hypot(p[0],p[2])-r(t))<1e-10);assert.equal(p[1],h(t));}
for(let i=0;i<120;i++){const d=8-4*i/119,f=matchedFov(48,.6,8,d);assert.ok(Math.abs(sphereAngularSize(.6,8)/Math.tan(f*Math.PI/360)-sphereAngularSize(.6,d)/Math.tan(48*Math.PI/360))<1e-12);}
assert.throws(()=>sphereAngularSize(.6,.5),RangeError);
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const fps=24;
 console.log('T05 regression: rendering seven variants including rig-dolly and rig-zoom');
 for(const [name,scene,dof] of [['orbit','cube-orbit',false],['rack-clean','rack-focus',false],['rack-dof','rack-focus',true],['dolly','dolly-zoom',false],['zoom','dolly-zoom',true],['rig-dolly','camera-rig-test',false],['rig-zoom','camera-rig-test',true]]){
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
