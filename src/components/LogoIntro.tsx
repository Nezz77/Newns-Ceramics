"use client";

import Image from "next/image";
import {useEffect, useRef} from "react";

const clamp = (n:number) => Math.max(0, Math.min(1,n));
const ease = (n:number) => n*n*(3-2*n);

function sampleLogo(image:HTMLImageElement) {
  const sample = document.createElement("canvas");
  sample.width = 360;
  sample.height = 120;
  const ctx = sample.getContext("2d")!;
  ctx.drawImage(image,0,0,360,120);
  const pixels = ctx.getImageData(0,0,360,120).data;
  const particles = [];
  for(let y=0;y<120;y++) for(let x=0;x<360;x++) {
    if(pixels[(y*360+x)*4+3]<80 || Math.random()>.57) continue;
    particles.push({
      u:x/360, v:y/120, delay:(1-x/360)*290+Math.random()*140,
      dx:Math.random()-.5, dy:Math.random()-.5,
      size:1+Math.random()*1.9, tone:Math.floor(Math.random()*4)
    });
  }
  return particles;
}

export default function LogoIntro(){
  const overlay = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const panel = overlay.current!;
    const logo = panel.querySelector("img")!;
    const canvas = panel.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    const header = document.querySelector<HTMLElement>(".header-logo");
    const sheet = panel.querySelector<HTMLElement>(".intro-sheet")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if(!ctx || !header || reduced.matches || location.hash){
      panel.hidden=true;
      return;
    }
    let stopped=false, frame=0;
    const events = new AbortController();
    const finish=()=>{
      stopped=true;
      cancelAnimationFrame(frame);
      clearTimeout(limit);
      events.abort();
      header.style.removeProperty("opacity");
      panel.hidden=true;
      canvas.width=0;
    };
    const limit=setTimeout(finish,4200);
    for(const type of ["keydown","pointerdown","wheel","resize","pagehide"]){
      window.addEventListener(type,finish,{signal:events.signal,passive:true});
    }
    reduced.addEventListener("change",finish,{signal:events.signal});
    panel.hidden=false;
    header.style.opacity="0";

    async function play(){
      await Promise.all([logo.decode(),header!.querySelector("img")!.decode(),
        new Promise(resolve=>setTimeout(resolve,650))]);
      if(stopped)return;
      const dots=sampleLogo(logo);
      const from=logo.getBoundingClientRect(), to=header!.getBoundingClientRect();
      const scale=Math.min(devicePixelRatio,2);
      canvas.width=innerWidth*scale;
      canvas.height=innerHeight*scale;
      ctx!.scale(scale,scale);
      const colors=document.documentElement.dataset.theme==="dark"
        ? ["#f7e7ca","#ead0ad","#c08c54","#fff8ed"]
        : ["#62432e","#aa7947","#362d25","#c09261"];
      const spread=Math.min(420,innerWidth*.72);
      const start=performance.now();
      panel.classList.add("dissolving");
      function draw(now:number){
        const t=now-start;
        ctx!.clearRect(0,0,innerWidth,innerHeight);
        logo.style.clipPath="inset(0 "+(100*clamp((t-50)/310))+"% 0 0)";
        sheet.style.opacity=String(1-ease(clamp((t-260)/640)));
        header!.style.opacity=String(ease(clamp((t-960)/350)));
        for(const dot of dots){
          const p=clamp((t-dot.delay)/910);
          if(p===0 || p===1)continue;
          const f=ease(p), scatter=Math.sin(Math.PI*p);
          const x=(from.left+dot.u*from.width)*(1-f)+(to.left+dot.u*to.width)*f;
          const y=(from.top+dot.v*from.height)*(1-f)+(to.top+dot.v*to.height)*f;
          const r=dot.size*(1-.55*f);
          ctx!.globalAlpha=clamp(p*12)*clamp((1-p)*6);
          ctx!.fillStyle=colors[dot.tone];
          ctx!.fillRect(x+scatter*(dot.dx*spread+55*Math.sin(p*5)),y+scatter*(dot.dy*spread*.8-60),r,r);
        }
        if(t<1350)frame=requestAnimationFrame(draw);
        else finish();
      }
      frame=requestAnimationFrame(draw);
    }
    play().catch(finish);
    return finish;
  },[]);
  return <div className="logo-intro" ref={overlay} aria-hidden="true">
    <div className="intro-sheet"/>
    <Image src="/images/branding/logo.png" width={2172} height={724} sizes="(max-width: 600px) 78vw, 420px" alt="" priority/>
    <span className="intro-line"/>
    <canvas/>
  </div>;
}
