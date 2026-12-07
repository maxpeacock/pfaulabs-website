(() => {
  'use strict';
  const canvas = document.querySelector('#ocean');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = document.querySelector('#motion');
  const icon = document.querySelector('#motion-icon');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let running = !preference.matches, w = 0, h = 0, t = 0, last = 0, raf = 0;
  const speed = .65;
  function wave(x,u) {
    const q = x/w;
    return h*(.54+.41*u+(.12+.045*u)*Math.sin(q*Math.PI*2.15+t*.72+u*1.8)+.065*Math.sin(q*10-t*.6+u*3)-.24*Math.exp(-Math.pow((q-.76)/.24,2)));
  }
  function draw() {
    if (!w || !h) return;
    ctx.clearRect(0,0,w,h);
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#030710');bg.addColorStop(.65,'#071623');bg.addColorStop(1,'#031019');
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    const gl=ctx.createLinearGradient(0,h,w,0);
    gl.addColorStop(0,'#143a75');gl.addColorStop(.34,'#147c8c');gl.addColorStop(.64,'#60d9c0');gl.addColorStop(.85,'#2483a0');gl.addColorStop(1,'#b9a16b');
    const step=Math.max(5,w/250);
    for(let i=0;i<76;i++) {
      const u=i/75;ctx.beginPath();
      for(let x=0;x<=w+step;x+=step){const y=wave(x,u);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      ctx.strokeStyle=gl;ctx.globalAlpha=.14+.47*Math.sin(Math.PI*(u*.85+.06));ctx.lineWidth=i%12===0?1.2:.65;ctx.stroke();
    }
    for(let i=0;i<90;i++){
      const x=((i*157.399+t*(4+i%9))%w+w)%w,u=(i*37%101)/100;
      ctx.globalAlpha=.15+.35*(.5+.5*Math.sin(i+t));ctx.fillStyle=i%13===0?'#dbc28b':'#7ce8d2';ctx.beginPath();ctx.arc(x,wave(x,u),i%13===0?1.6:.7,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    const shade=ctx.createRadialGradient(w*.45,h*.49,0,w*.45,h*.49,Math.max(w*.48,h*.3));
    shade.addColorStop(0,'#030912b8');shade.addColorStop(.55,'#03091255');shade.addColorStop(1,'#03091200');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
  }
  function size(){w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw();}
  function animate(now){raf=0;if(!running||document.hidden)return;if(last)t+=Math.min((now-last)/1000,.05)*speed;last=now;draw();raf=requestAnimationFrame(animate);}
  function sync(){const label=running?'Pause animation':'Start animation';motion.setAttribute('aria-label',label);motion.title=label;icon.setAttribute('d',running?'M5 3v10 M11 3v10':'M5 3l8 5-8 5z');if(running&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(animate);}else if((!running||document.hidden)&&raf){cancelAnimationFrame(raf);raf=0;}}
  motion.hidden=false;motion.addEventListener('click',()=>{running=!running;sync();});
  preference.addEventListener('change',e=>{running=!e.matches;sync();});
  document.addEventListener('visibilitychange',sync);window.addEventListener('resize',size,{passive:true});
  size();sync();
})();
