// Three.js r180; pure channels, seconds/metres/radians, vertical FOV degrees.
export const smoothstep=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
export function channel(a,b,start,end,ease=smoothstep){
 if(![a,b,start,end].every(Number.isFinite)||end<=start)throw RangeError('Invalid channel');
 return t=>a+(b-a)*ease(Math.max(0,Math.min(1,(t-start)/(end-start))));
}
export function orbitPosition(t,{center=()=>[0,0,0],angle,radius,height}){
 const [x,y,z]=center(t),a=angle(t),r=radius(t);
 if(!(r>0))throw RangeError('Invalid radius');
 return [x+r*Math.cos(a),y+height(t),z+r*Math.sin(a)];
}
export function sphereAngularSize(r,d){
 if(!(r>0&&d>r))throw RangeError('Camera must be outside sphere');
 return r/Math.sqrt(d*d-r*r);
}
export function matchedFov(f0,r,baseDistance,dollyDistance){
 if(!(f0>0&&f0<180))throw RangeError('Invalid FOV');
 return 360/Math.PI*Math.atan(Math.tan(f0*Math.PI/360)*sphereAngularSize(r,baseDistance)/sphereAngularSize(r,dollyDistance));
}
export function applyCamera(camera,t,{position,aim,fov,roll=()=>0}){
 camera.position.fromArray(position(t));camera.up.set(0,1,0);
 const target=aim(t);if(camera.position.distanceToSquared(camera.position.clone().fromArray(target))<1e-12)throw RangeError('Coincident aim');
 camera.lookAt(...target);camera.rotateZ(roll(t));
 camera.fov=fov(t);if(!(camera.fov>0&&camera.fov<180))throw RangeError('Invalid FOV');
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
}
