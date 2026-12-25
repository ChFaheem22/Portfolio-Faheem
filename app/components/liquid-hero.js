'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

/** Reveals a warm, color-graded version of the same portrait through a fading brush. */
export default function LiquidHero() {
  const box=useRef(null), canvas=useRef(null);
  useEffect(()=>{
    const host=box.current, cv=canvas.current;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover: hover) and (pointer: fine)');
    if(!host||!cv||reduce.matches||!fine.matches)return;
    const ctx=cv.getContext('2d'); if(!ctx)return;
    const source=new window.Image(); source.src='/pic-4.jpeg';
    const layer=document.createElement('canvas'), brush=document.createElement('canvas');
    const lc=layer.getContext('2d'), bc=brush.getContext('2d');
    if(!lc||!bc)return;
    let W=0,H=0,dpr=1,radius=143,last=null,queue=[],raf=0,idle=0,painted=false,active=true;
    function resize(){
      const r=host.getBoundingClientRect();
      dpr=Math.min(window.devicePixelRatio||1,2);
      W=Math.round(r.width*dpr);H=Math.round(r.height*dpr);
      cv.width=layer.width=W;cv.height=layer.height=H;
      radius=143*dpr;
      brush.width=brush.height=Math.ceil(radius*2);
      if(!source.naturalWidth||!W||!H)return;
      const scale=Math.max(W/source.naturalWidth,H/source.naturalHeight),w=source.naturalWidth*scale,h=source.naturalHeight*scale;
      lc.clearRect(0,0,W,H);
      // Canvas filters leave the original photo untouched. Both layers use identical cover positioning.
      lc.filter='grayscale(1) sepia(1) saturate(4.8) hue-rotate(331deg) brightness(1.02) contrast(1.06)';
      lc.drawImage(source,(W-w)/2,(H-h)/2,w,h);
      lc.filter='none';
      lc.globalCompositeOperation='multiply';
      lc.fillStyle='rgba(255,105,24,.50)';lc.fillRect(0,0,W,H);
      lc.globalCompositeOperation='source-over';
    }
    function stamp(x,y){
      const size=brush.width,c=size/2;
      bc.globalCompositeOperation='source-over';bc.clearRect(0,0,size,size);
      const grad=bc.createRadialGradient(c,c,0,c,c,c);
      grad.addColorStop(0,'rgba(255,255,255,1)');grad.addColorStop(.55,'rgba(255,255,255,.82)');grad.addColorStop(1,'rgba(255,255,255,0)');
      bc.fillStyle=grad;bc.fillRect(0,0,size,size);
      bc.globalCompositeOperation='source-in';bc.drawImage(layer,x-c,y-c,size,size,0,0,size,size);
      ctx.globalCompositeOperation='source-over';ctx.drawImage(brush,x-c,y-c);
    }
    function frame(){
      if(!active)return;
      if(queue.length){idle=0;painted=true;}else idle++;
      if(painted&&W&&H&&source.naturalWidth){
        ctx.globalCompositeOperation='destination-out';ctx.fillStyle=`rgba(0,0,0,${queue.length ? .016 :Math.min(.016+idle*.004,.5)})`;ctx.fillRect(0,0,W,H);
        for(const p of queue)stamp(p.x,p.y);queue=[];
        if(idle>100){ctx.clearRect(0,0,W,H);painted=false;}
      }
      if(painted||queue.length)raf=requestAnimationFrame(frame);else raf=0;
    }
    function move(e){
      if(e.pointerType==='touch'||!source.naturalWidth)return;
      const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*dpr,y=(e.clientY-r.top)*dpr;
      if(x<0||y<0||x>W||y>H){last=null;return;}
      if(last){const dx=x-last.x,dy=y-last.y,n=Math.min(Math.max(1,Math.ceil(Math.hypot(dx,dy)/(radius*.3))),50);for(let i=1;i<=n;i++)queue.push({x:last.x+dx*i/n,y:last.y+dy*i/n});}else queue.push({x,y});
      last={x,y};idle=0;if(!raf)raf=requestAnimationFrame(frame);
    }
    const observer=new ResizeObserver(resize);observer.observe(host);
    source.addEventListener('load',resize);resize();
    window.addEventListener('pointermove',move,{passive:true});
    const leave=()=>{last=null;};window.addEventListener('pointerout',leave);
    return()=>{active=false;cancelAnimationFrame(raf);observer.disconnect();source.removeEventListener('load',resize);window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);};
  },[]);
  return <div className="liquid" ref={box}><Image src="/pic-4.jpeg" alt="" fill unoptimized priority sizes="100vw"/><canvas aria-hidden="true" ref={canvas}/></div>;
}
