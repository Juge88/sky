const D2R=Math.PI/180,R2D=180/Math.PI;
const norm=a=>((a%360)+360)%360;
const norm180=a=>{a=norm(a);return a>180?a-360:a};
const jd=t=>t/86400000+2440587.5;
const gmst=t=>norm(280.46061837+360.98564736629*(jd(t)-2451545));

function kep(Mdeg,e){
  const M=Mdeg*D2R;let E=M+e*Math.sin(M)*(1+e*Math.cos(M));
  for(let i=0;i<10;i++){const dE=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));E-=dE;if(Math.abs(dE)<1e-10)break}
  return E;
}
const EL={
  mercury:d=>[48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,0.387098,0.205635+5.59e-10*d,168.6562+4.0923344368*d],
  venus:d=>[76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,0.72333,0.006773-1.302e-9*d,48.0052+1.6021302244*d],
  mars:d=>[49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,0.093405+2.516e-9*d,18.6021+0.5240207766*d],
  jupiter:d=>[100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,0.048498+4.469e-9*d,19.895+0.0830853001*d],
  saturn:d=>[113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,0.055546-9.499e-9*d,316.967+0.0334442282*d]
};
function sunEcl(d){
  const w=282.9404+4.70935e-5*d,e=0.016709-1.151e-9*d,M=356.047+0.9856002585*d;
  const E=kep(M,e),xv=Math.cos(E)-e,yv=Math.sqrt(1-e*e)*Math.sin(E);
  return {lon:norm(Math.atan2(yv,xv)*R2D+w),r:Math.hypot(xv,yv),M,w};
}
function eclToEq(lon,lat,r,d){
  const L=lon*D2R,B=lat*D2R,x=r*Math.cos(L)*Math.cos(B),y=r*Math.sin(L)*Math.cos(B),z=r*Math.sin(B);
  const ec=(23.4393-3.563e-7*d)*D2R,ye=y*Math.cos(ec)-z*Math.sin(ec),ze=y*Math.sin(ec)+z*Math.cos(ec);
  return {ra:norm(Math.atan2(ye,x)*R2D),dec:Math.atan2(ze,Math.hypot(x,ye))*R2D,dist:r};
}
function helio(name,d,perturb){
  const [N,i,w,a,e,M]=EL[name](d),E=kep(M,e);
  const xv=a*(Math.cos(E)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(yv,xv)*R2D,r=Math.hypot(xv,yv);
  const Nr=N*D2R,ir=i*D2R,vw=(v+w)*D2R;
  let xh=r*(Math.cos(Nr)*Math.cos(vw)-Math.sin(Nr)*Math.sin(vw)*Math.cos(ir));
  let yh=r*(Math.sin(Nr)*Math.cos(vw)+Math.cos(Nr)*Math.sin(vw)*Math.cos(ir));
  let zh=r*Math.sin(vw)*Math.sin(ir);
  let lon=Math.atan2(yh,xh)*R2D,lat=Math.atan2(zh,Math.hypot(xh,yh))*R2D;
  if(perturb&&(name==='jupiter'||name==='saturn')){
    const Mj=EL.jupiter(d)[5],Ms=EL.saturn(d)[5],s=x=>Math.sin(x*D2R),c=x=>Math.cos(x*D2R);
    if(name==='jupiter')lon+=-0.332*s(2*Mj-5*Ms-67.6)-0.056*s(2*Mj-2*Ms+21)+0.042*s(3*Mj-5*Ms+21)-0.036*s(Mj-2*Ms)+0.022*c(Mj-Ms)+0.023*s(2*Mj-3*Ms+52)-0.016*s(Mj-5*Ms-69);
    else{lon+=0.812*s(2*Mj-5*Ms-67.6)-0.229*c(2*Mj-4*Ms-2)+0.119*s(Mj-2*Ms-3)+0.046*s(2*Mj-6*Ms-69)+0.014*s(Mj-3*Ms+32);lat+=-0.02*c(2*Mj-4*Ms-2)+0.018*s(2*Mj-6*Ms-49)}
    const L=lon*D2R,B=lat*D2R;xh=r*Math.cos(L)*Math.cos(B);yh=r*Math.sin(L)*Math.cos(B);zh=r*Math.sin(B);
  }
  return [xh,yh,zh];
}
function moonEcl(d){
  const N=125.1228-0.0529538083*d,i=5.1454,w=318.0634+0.1643573223*d,e=0.0549,M=115.3654+13.0649929509*d,a=60.2666;
  const E0=kep(M,e),xv=a*(Math.cos(E0)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E0),v=Math.atan2(yv,xv)*R2D;let r=Math.hypot(xv,yv);
  const Nr=N*D2R,ir=i*D2R,vw=(v+w)*D2R;
  const xh=r*(Math.cos(Nr)*Math.cos(vw)-Math.sin(Nr)*Math.sin(vw)*Math.cos(ir)),yh=r*(Math.sin(Nr)*Math.cos(vw)+Math.cos(Nr)*Math.sin(vw)*Math.cos(ir)),zh=r*Math.sin(vw)*Math.sin(ir);
  let lon=Math.atan2(yh,xh)*R2D,lat=Math.atan2(zh,Math.hypot(xh,yh))*R2D;
  const sn=sunEcl(d),Ms=sn.M,Ls=Ms+sn.w,Lm=M+w+N,Dd=Lm-Ls,F=Lm-N,Mm=M,s=x=>Math.sin(x*D2R),c=x=>Math.cos(x*D2R);
  lon+=-1.274*s(Mm-2*Dd)+0.658*s(2*Dd)-0.186*s(Ms)-0.059*s(2*Mm-2*Dd)-0.057*s(Mm-2*Dd+Ms)+0.053*s(Mm+2*Dd)+0.046*s(2*Dd-Ms)+0.041*s(Mm-Ms)-0.035*s(Dd)-0.031*s(Mm+Ms)-0.015*s(2*F-2*Dd)+0.011*s(Mm-4*Dd);
  lat+=-0.173*s(F-2*Dd)-0.055*s(Mm-F-2*Dd)-0.046*s(Mm+F-2*Dd)+0.033*s(F+2*Dd)+0.017*s(2*Mm+F);
  r+=-0.58*c(Mm-2*Dd)-0.46*c(2*Dd);
  return {lon:norm(lon),lat,r};
}
const BODY_IDS=['sun','moon','mercury','venus','mars','jupiter','saturn'];
function body(id,t){
  const d=jd(t)-2451543.5,sn=sunEcl(d);
  if(id==='sun'){const q=eclToEq(sn.lon,0,sn.r,d);q.lon=sn.lon;return q}
  if(id==='moon'){const m=moonEcl(d),q=eclToEq(m.lon,m.lat,m.r,d);q.lon=m.lon;q.lat=m.lat;q.slon=sn.lon;return q}
  const [xh,yh,zh]=helio(id,d,true),xs=sn.r*Math.cos(sn.lon*D2R),ys=sn.r*Math.sin(sn.lon*D2R);
  const xg=xh+xs,yg=yh+ys,zg=zh,r=Math.hypot(xg,yg,zg);
  return eclToEq(Math.atan2(yg,xg)*R2D,Math.asin(zg/r)*R2D,r,d);
}
function moonPhase(t){
  const q=body('moon',t),el=norm(q.lon-q.slon);
  return {illum:(1-Math.cos(el*D2R)*Math.cos(q.lat*D2R))/2,waxing:el<180,elong:el};
}
function makeHz(t,lat,lon){
  const lst=gmst(t)+lon,sl=Math.sin(lat*D2R),cl=Math.cos(lat*D2R);
  return function(ra,dec,topoDist){
    const H=(lst-ra)*D2R,dr=dec*D2R,sd=Math.sin(dr),cd=Math.cos(dr),cH=Math.cos(H);
    let alt=Math.asin(sd*sl+cd*cl*cH)*R2D;
    const az=norm(Math.atan2(Math.sin(H),cH*sl-(sd/cd)*cl)*R2D+180);
    if(topoDist)alt-=Math.asin(1/topoDist)*R2D*Math.cos(alt*D2R);
    return {az,alt};
  };
}
function bodyHz(id,t,lat,lon){
  const q=body(id,t),h=makeHz(t,lat,lon)(q.ra,q.dec,id==='moon'?q.dist:0);
  h.ra=q.ra;h.dec=q.dec;return h;
}
function findCross(fn,t0,hours,step,thresh){
  let prev=fn(t0),rise=null,set=null,max=-99,maxT=t0;
  for(let t=t0+step;t<=t0+hours*3600000;t+=step){
    const a=fn(t);
    if(a>max){max=a;maxT=t}
    if(prev<thresh&&a>=thresh&&rise===null)rise=(t-step)+(thresh-prev)/(a-prev)*step;
    if(prev>=thresh&&a<thresh&&set===null)set=(t-step)+(prev-thresh)/(prev-a)*step;
    prev=a;
  }
  return {rise,set,max,maxT};
}

/* ---- ISS demo orbit (circular model, NOT the real station) ---- */
const ISS_EPOCH=Date.UTC(2026,9,24,0,0,0),RE=6371,ISS_ALT=420;
let ISSEL=null; /* real orbit elements from the pointer (/api/iss); null = demo orbit */
function issKeplerEci(t){return keplerEci(ISSEL,t)}
function keplerEci(e,t){
  const MU=398600.4418,J2=1.08263e-3,dts=(t-e.epoch)/1000;
  const n=e.n*2*Math.PI/86400,a=Math.cbrt(MU/(n*n)),ec=e.ecc,p=a*(1-ec*ec),k=(RE/p)*(RE/p),ci=Math.cos(e.inc*D2R),si=Math.sin(e.inc*D2R);
  const raan=e.raan*D2R+(-1.5*J2*k*n*ci)*dts,argp=e.argp*D2R+(0.75*J2*k*n*(5*ci*ci-1))*dts;
  const M=e.ma*D2R+(n*(1+0.75*J2*k*Math.sqrt(1-ec*ec)*(3*ci*ci-1)))*dts;
  const E=kep(M*R2D,ec),xo=a*(Math.cos(E)-ec),yo=a*Math.sqrt(1-ec*ec)*Math.sin(E),r=Math.hypot(xo,yo),u=argp+Math.atan2(yo,xo);
  const co=Math.cos(raan),so=Math.sin(raan);
  return [r*(co*Math.cos(u)-so*ci*Math.sin(u)),r*(so*Math.cos(u)+co*ci*Math.sin(u)),r*si*Math.sin(u)];
}
function issState(t,lat,lon){
  let X,Y,Z;
  if(ISSEL){[X,Y,Z]=issKeplerEci(t)}
  else{
    const dt=(t-ISS_EPOCH)/86400000,om=norm(120-5.0*dt)*D2R,u=norm(360*dt*1440/92.9)*D2R,inc=51.64*D2R;
    const x=Math.cos(om)*Math.cos(u)-Math.sin(om)*Math.cos(inc)*Math.sin(u);
    const y=Math.sin(om)*Math.cos(u)+Math.cos(om)*Math.cos(inc)*Math.sin(u);
    const z=Math.sin(inc)*Math.sin(u),rd=RE+ISS_ALT;X=x*rd;Y=y*rd;Z=z*rd;
  }
  return eciState(X,Y,Z,t,lat,lon);
}
function satState(e,t,lat,lon){const [X,Y,Z]=keplerEci(e,t);return eciState(X,Y,Z,t,lat,lon)}
function eciState(X,Y,Z,t,lat,lon){
  const rs=Math.hypot(X,Y,Z),la=Math.asin(Z/rs)*R2D,lo=norm180(Math.atan2(Y,X)*R2D-gmst(t));
  const cl=Math.cos(la*D2R),sx=rs*cl*Math.cos(lo*D2R),sy=rs*cl*Math.sin(lo*D2R),sz=rs*Math.sin(la*D2R);
  const p=lat*D2R,l=lon*D2R,ox=RE*Math.cos(p)*Math.cos(l),oy=RE*Math.cos(p)*Math.sin(l),oz=RE*Math.sin(p);
  const dx=sx-ox,dy=sy-oy,dz=sz-oz,range=Math.hypot(dx,dy,dz);
  const E=-Math.sin(l)*dx+Math.cos(l)*dy,N=-Math.sin(p)*Math.cos(l)*dx-Math.sin(p)*Math.sin(l)*dy+Math.cos(p)*dz,U=Math.cos(p)*Math.cos(l)*dx+Math.cos(p)*Math.sin(l)*dy+Math.sin(p)*dz;
  return {lat:la,lon:lo,alt:rs-RE,az:norm(Math.atan2(E,N)*R2D),el:Math.asin(U/range)*R2D,range,eci:[X,Y,Z]};
}
function issSunlit(t,st){
  const s=body('sun',t),a=s.ra*D2R,b=s.dec*D2R,sv=[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)];
  const r=st.eci,dot=r[0]*sv[0]+r[1]*sv[1]+r[2]*sv[2];
  if(dot>=0)return true;
  const px=r[0]-dot*sv[0],py=r[1]-dot*sv[1],pz=r[2]-dot*sv[2];
  return Math.hypot(px,py,pz)>RE;
}
const DIRS=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const dirName=az=>DIRS[Math.round(norm(az)/22.5)%16];
function findPasses(t0,days,lat,lon){
  const step=15000,end=t0+days*86400000,out=[];let cur=null;
  for(let t=t0;t<end;t+=step){
    const s=issState(t,lat,lon);
    if(s.el>10){
      if(!cur)cur={start:t,startAz:s.az,max:s.el,maxT:t,maxAz:s.az};
      if(s.el>cur.max){cur.max=s.el;cur.maxT=t;cur.maxAz=s.az}
      cur.end=t;cur.endAz=s.az;
    }else if(cur){out.push(cur);cur=null}
  }
  if(cur)out.push(cur);
  for(const p of out){
    const sa=bodyHz('sun',p.maxT,lat,lon).alt,st=issState(p.maxT,lat,lon),lit=issSunlit(p.maxT,st);
    p.sunAlt=sa;p.lit=lit;
    p.visible=sa<-6&&lit;
    p.why=p.visible?'':(sa>=-6?'Daylight':'ISS in Earth’s shadow');
    p.stars=!p.visible?0:p.max>=60?3:p.max>=35?2:1;
  }
  return out;
}
