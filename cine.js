// Movimiento de la portada. Las cifras flotantes copian las reales que lee moneda.js de la red.
(function(){
"use strict";
const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
// 1. Cifras reales en las tarjetas flotantes
[["pUsd","fPre"],["dDue","fDue"],["dOps","fOps"]].forEach(([de,a])=>{const o=document.getElementById(de),d=document.getElementById(a);if(!o||!d)return;
 const copia=()=>d.textContent=o.textContent;new MutationObserver(copia).observe(o,{childList:true,characterData:true,subtree:true});copia()});
// 2. Aparecer al bajar
if("IntersectionObserver" in window&&!quieto){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ver");io.unobserve(e.target);setTimeout(()=>e.target.classList.remove("rev","ver"),900)}}),{threshold:.08});
 document.querySelectorAll("#pub section .vid,#pub section h2").forEach(x=>{x.classList.add("rev");io.observe(x)})}
// 3. Fondo vivo: polvo de oro, haces de luz y rejilla en perspectiva
const c=document.getElementById("fondo");if(!c)return;const g=c.getContext("2d");let W,H,P=[],R=[];
function medir(){const k=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*k;c.height=H*k;g.setTransform(k,0,0,k,0,0);
 const n=Math.min(90,Math.round(W*H/15000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.9+.4,v:Math.random()*.35+.08,f:Math.random()*6.3,o:Math.random()<.78}));
 R=Array.from({length:7},(_,i)=>({y:H*(.08+i*.135),x:Math.random()*W,v:1.1+Math.random()*1.8,l:120+Math.random()*220,o:i%3!==0}))}
function cuadro(t){g.clearRect(0,0,W,H);
 const h=H*.68,m=(t/55)%46;g.lineWidth=1;g.strokeStyle="rgba(242,193,78,.09)";g.beginPath();
 for(let i=-12;i<=12;i++){g.moveTo(W/2+i*26,h);g.lineTo(W/2+i*W*.16,H)}
 for(let y=m;y<H-h;y+=46){const q=h+(y*y)/(H-h);g.moveTo(0,q);g.lineTo(W,q)}g.stroke();
 for(const r of R){r.x+=r.v;if(r.x-r.l>W)r.x=-20;const col=r.o?"242,193,78":"90,242,184",d=g.createLinearGradient(r.x-r.l,0,r.x,0);d.addColorStop(0,"rgba("+col+",0)");d.addColorStop(1,"rgba("+col+",.5)");g.strokeStyle=d;g.beginPath();g.moveTo(r.x-r.l,r.y);g.lineTo(r.x,r.y);g.stroke()}
 for(const p of P){p.y-=p.v;p.x+=Math.sin(t/1400+p.f)*.22;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
  g.fillStyle=(p.o?"rgba(255,222,140,":"rgba(110,245,190,")+(.28+.5*Math.abs(Math.sin(t/900+p.f)))+")";g.beginPath();g.arc(p.x,p.y,p.r,0,6.3);g.fill()}
 if(!quieto)requestAnimationFrame(cuadro)}
addEventListener("resize",medir);medir();requestAnimationFrame(cuadro);
})();
