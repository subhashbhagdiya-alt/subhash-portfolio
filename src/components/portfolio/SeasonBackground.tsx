import { useEffect, useRef } from "react";
import { seasonStyle, type Season } from "@/lib/season";

type Particle = { x: number; y: number; vx: number; vy: number; size: number; alpha: number; phase: number };
const COUNTS = { rain: 110, winter: 85, summer: 42, spring: 58, autumn: 62 } as const;

export function SeasonBackground({ season, reduced }: { season: Season; reduced: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const style = seasonStyle(season);

  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let width = 0, height = 0, raf = 0, last = performance.now();
    const small = window.innerWidth < 640;
    const frameLimit = small ? 33 : 0;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    const resize = () => { width = innerWidth; height = innerHeight; el.width = width*dpr; el.height = height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resize();
    const scale = Math.min(1.35, Math.max(.35, width*height/(1280*800)));
    const spawn = (initial: boolean): Particle => {
      const r=Math.random(), x=Math.random()*width, y=Math.random()*height;
      if(style==="rain") return {x:Math.random()*(width+160)-80,y:initial?y:-30,vx:-1.2,vy:12+r*9,size:8+r*15,alpha:.15+r*.35,phase:0};
      if(style==="winter") return {x,y:initial?y:-10,vx:0,vy:.4+r*1.2,size:1+r*2,alpha:.25+r*.55,phase:r*100};
      if(style==="autumn") return {x,y:initial?y:-15,vx:(r-.5)*1.5,vy:.5+r*1.5,size:4+r*4,alpha:.45+r*.4,phase:r*6};
      return {x,y:initial?y:height+10,vx:(r-.5)*.5,vy:-(.15+r*.4),size:1+r*3,alpha:.4+r*.5,phase:r*6};
    };
    const particles=Array.from({length:Math.round(COUNTS[style]*scale)},()=>spawn(true));
    let flashAt=performance.now()+18000+Math.random()*16000;
    const draw=(now:number)=>{
      if(!reduced) raf=requestAnimationFrame(draw);
      if(now-last<frameLimit)return;
      const dt=reduced?0:Math.min(3,(now-last)/16.67); last=now; ctx.clearRect(0,0,width,height);
      if(style==="rain"){
        ctx.lineWidth=1;ctx.lineCap="round";
        for(const p of particles){ctx.strokeStyle=`rgba(170,210,255,${p.alpha})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-2,p.y+p.size);ctx.stroke();p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>height)Object.assign(p,spawn(false));}
        if(!reduced&&now>flashAt&&flash.current){flash.current.animate([{opacity:0},{opacity:.1},{opacity:0}],{duration:650});flashAt=now+25000+Math.random()*20000;}
      } else if(style==="winter"){
        ctx.fillStyle="#fff";for(const p of particles){ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();p.phase+=.015*dt;p.y+=p.vy*dt;p.x+=Math.sin(p.phase)*.5*dt;if(p.y>height+8)Object.assign(p,spawn(false));}ctx.globalAlpha=1;
      } else if(style==="autumn"){
        for(const p of particles){p.phase+=.025*dt;ctx.globalAlpha=p.alpha;ctx.fillStyle=["#d97732","#e8ad45","#b84f29"][Math.floor(p.phase)%3];ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.phase);ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*.55,0,0,Math.PI*2);ctx.fill();ctx.restore();p.x+=(p.vx+Math.sin(p.phase)*.45)*dt;p.y+=p.vy*dt;if(p.y>height+15)Object.assign(p,spawn(false));}ctx.globalAlpha=1;
      } else if(style==="spring"){
        for(const p of particles){p.phase+=.02*dt;ctx.globalAlpha=p.alpha;ctx.fillStyle="#f4b8df";for(let k=0;k<5;k++){const a=k*Math.PI*2/5+p.phase;ctx.beginPath();ctx.ellipse(p.x+Math.cos(a)*p.size,p.y+Math.sin(a)*p.size,p.size*.55,p.size*.8,a,0,Math.PI*2);ctx.fill();}p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.phase)*.4)*dt;if(p.y<-10)Object.assign(p,spawn(false));}ctx.globalAlpha=1;
      } else {
        for(const p of particles){p.phase+=.02*dt;ctx.globalAlpha=Math.max(0,(.4+Math.sin(p.phase*1.7)*.4)*.9);ctx.fillStyle="#ffd782";ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();p.y+=p.vy*dt;p.x+=Math.sin(p.phase)*.3*dt;if(p.y<-20)Object.assign(p,spawn(false));}ctx.globalAlpha=1;
      }
    };
    const start=()=>{cancelAnimationFrame(raf);last=performance.now()-40;raf=requestAnimationFrame(draw);};
    const visibility=()=>document.hidden?cancelAnimationFrame(raf):start();
    window.addEventListener("resize",resize);document.addEventListener("visibilitychange",visibility);start();
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",visibility);};
  },[style,reduced]);

  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
    <div className={`season-glow season-${style}`} />
    <div className={`scenery scenery-${style}`} />
    {style==="summer"&&<div className="heat-shimmer"/>}
    {style==="rain"&&<div className="rain-floor"/>}
    <canvas ref={canvas} className="absolute inset-0 h-full w-full"/>
    <div ref={flash} className="absolute inset-0 bg-[oklch(0.9_0.05_250)] opacity-0"/>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)] opacity-70"/>
  </div>;
}
