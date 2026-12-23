(() => {
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });
  const seasonLabel = document.getElementById('seasonName');
  const pauseBtn = document.getElementById('pauseBtn');
  const soundBtn = document.getElementById('soundBtn');
  const speedInput = document.getElementById('speed');
  const speedValue = document.getElementById('speedValue');

  const W = 480, H = 270;
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const g = off.getContext('2d');
  let width = 0, height = 0, dpr = 1, last = 0, elapsed = 0;
  let paused = false, speed = 1, audio = null, soundOn = false;
  const duration = 36;
  const rand = (a,b) => a + Math.random()*(b-a);
  const mix = (a,b,t) => a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const palettes = {
    winter:{sky1:[91,91,153],sky2:[202,190,232],left:[151,91,105],right:[69,76,126],light:[194,160,188],dark:[66,69,112],ground:[220,222,239],grass:[179,190,218],water:[105,174,225],foam:[190,224,249],tree:[76,65,91],leaf:[202,192,229],sun:[239,222,244]},
    spring:{sky1:[55,155,231],sky2:[173,224,250],left:[190,103,67],right:[72,79,139],light:[239,163,105],dark:[61,63,111],ground:[116,183,91],grass:[181,215,113],water:[57,157,225],foam:[192,238,255],tree:[93,58,48],leaf:[247,139,185],sun:[255,226,135]}
  };
  const particles = Array.from({length:170},()=>({x:rand(0,W),y:rand(0,H),v:rand(.25,1.2),d:rand(-.4,.4),s:Math.random()<.75?1:2,p:rand(0,6.28)}));
  const px=(c,x,y,w,h)=>{g.fillStyle=`rgb(${c.join(',')})`;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));};
  const poly=(c,pts)=>{g.fillStyle=`rgb(${c.join(',')})`;g.beginPath();g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fill();};
  const smooth=(a,b,x)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  function resize(){dpr=Math.min(devicePixelRatio||1,2);width=innerWidth;height=innerHeight;canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);ctx.imageSmoothingEnabled=true;}
  addEventListener('resize',resize);resize();

  function drawScene(t,s){
    const a=palettes.winter,b=palettes.spring,p={};for(const k in a)p[k]=mix(a[k],b[k],s);
    for(let y=0;y<H;y++){px(mix(p.sky1,p.sky2,y/H),0,y,W,1);}
    // distant sun and soft block clouds
    g.fillStyle=`rgb(${p.sun.join(',')})`;g.beginPath();g.arc(355,42,13,0,Math.PI*2);g.fill();
    [[40,37,35],[255,28,42],[390,62,24]].forEach(([x,y,w])=>{px([235,238,249],x,y,w,4);px([235,238,249],x+8,y-4,w-16,4);});
    // canyon walls
    poly(p.left,[[0,38],[55,31],[91,55],[116,90],[135,134],[140,174],[0,178]]);
    poly(p.light,[[0,69],[35,62],[57,87],[75,124],[0,137]]);
    poly(p.right,[[480,32],[430,42],[396,72],[369,111],[350,160],[480,178]]);
    poly(p.dark,[[480,66],[441,74],[412,109],[480,137]]);
    px(p.dark,0,165,W,15);px(p.light,0,164,W,4);
    px(p.dark,144,158,178,20);px(p.light,144,157,178,4);
    // waterfall and animated vertical highlights
    px(p.water,157,164,145,59);px(p.foam,162,164,5,59);px(p.water,178,164,7,59);
    px(p.foam,194,164,4,59);px(p.foam,239,164,7,59);px(p.water,271,164,5,59);
    for(let i=0;i<40;i++){let x=159+(i*37+Math.floor(t*(24+i%5)))%143,y=164+(i*19+Math.floor(t*(34+i%7)))%59;px(p.foam,x,y,1+(i%2),3+i%6);}
    // pool, ripples
    g.fillStyle=`rgb(${mix(p.water,[25,90,150],.25).join(',')})`;g.beginPath();g.ellipse(230,222,111,12,0,0,Math.PI*2);g.fill();
    for(let i=0;i<8;i++){g.strokeStyle=`rgb(${p.foam.join(',')})`;g.lineWidth=1;g.beginPath();g.ellipse(230+Math.sin(t+i)*4,225+i%3,18+(i*17+Math.floor(t*2))%75,2+i%3,0,0,Math.PI);g.stroke();}
    // foreground
    px(p.ground,0,232,W,38);px(p.grass,0,231,W,3);
    for(let i=0;i<150;i++){let x=(i*73)%W,y=235+(i*29)%34;px(mix(p.ground,p.grass,((i*17)%100)/180),x,y,1+(i%3),1);}
    // tree and branches
    px(p.tree,29,162,7,78);g.strokeStyle=`rgb(${p.tree.join(',')})`;g.lineWidth=4;g.beginPath();g.moveTo(33,185);g.lineTo(12,143);g.moveTo(34,178);g.lineTo(64,136);g.moveTo(34,159);g.lineTo(27,124);g.moveTo(53,150);g.lineTo(77,121);g.stroke();
    if(s>.02){[[12,139,8],[27,124,9],[48,137,8],[66,127,7],[8,124,6],[39,145,7],[77,119,5]].forEach(([x,y,r],i)=>{let c=p.leaf;px(c,x-r,y-2,r*2,5);px(c,x-2,y-r,5,r*2);px(mix(c,[255,229,238],.55),x-1,y-1,3,3);});}
    // bench
    px([112,65,48],47,213,57,5);px([190,119,72],47,204,57,5);px([112,65,48],50,198,52,5);px([70,51,49],54,218,4,15);px([70,51,49],94,218,4,15);px([112,65,48],50,232,52,3);
    // icicles
    if(s<.99){[[142,10],[153,7],[306,12],[319,8],[335,10],[349,6]].forEach(([x,l])=>poly([205,225,249],[[x,168],[x+4,168],[x+2,168+l*(1-s)]]));}
    // particles cross-fade between snow and petals
    particles.forEach((q,i)=>{q.p+=.025;q.x+=q.d+(s>.5?.25:-.05);q.y+=q.v;if(q.y>H+4){q.y=-4;q.x=rand(0,W);}if(q.x>W+4)q.x=-4;
      if(s<.8 && i<120){g.globalAlpha=(1-s/.8)*.95;px([247,249,255],q.x,q.y,q.s,q.s);}
      if(s>.12 && i>=45){g.globalAlpha=Math.min(1,(s-.12)/.45);px([255,185,211],q.x+Math.sin(q.p)*2,q.y,3,2);px([255,224,235],q.x+1,q.y-1,1,4);}
    });g.globalAlpha=1;
    // waterfall spray
    for(let i=0;i<25;i++){let x=230+Math.sin(t*2+i)*rand(7,23),y=220+(i*7+Math.floor(t*15))%12;px(mix([220,239,255],[255,231,242],s),x,y,1,1);}
  }
  function frame(now){
    const dt=Math.min((now-last)/1000||0,0.05);last=now;if(!paused)elapsed+=dt*speed;
    const phase=(elapsed%duration)/duration;const season=smooth(.12,.48,phase)*(1-smooth(.72,.98,phase));
    seasonLabel.textContent=season>.5?'SPRING':'WINTER';
    drawScene(elapsed,season);
    ctx.fillStyle='#171d2b';ctx.fillRect(0,0,canvas.width,canvas.height);
    const scale=Math.max(width/W,height/H),dw=W*scale,dh=H*scale;
    ctx.drawImage(off,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  pauseBtn.addEventListener('click',()=>{paused=!paused;pauseBtn.innerHTML=paused?'▶ <span>RESUME</span>':'Ⅱ <span>PAUSE</span>';pauseBtn.setAttribute('aria-label',paused?'Resume animation':'Pause animation');});
  speedInput.addEventListener('input',()=>{speed=Number(speedInput.value);speedValue.textContent=speed.toFixed(1)+'×';});
  soundBtn.addEventListener('click',()=>{
    if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){soundBtn.innerHTML='♫ <span>UNAVAILABLE</span>';return;}audio=new AC();const master=audio.createGain();master.gain.value=.035;master.connect(audio.destination);
      const buffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.22;
      const source=audio.createBufferSource();source.buffer=buffer;source.loop=true;const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=420;const gain=audio.createGain();gain.gain.value=0;
      source.connect(filter);filter.connect(gain);gain.connect(master);source.start();audio._gain=gain;
    }
    soundOn=!soundOn;if(audio.state==='suspended')audio.resume();audio._gain.gain.setTargetAtTime(soundOn ? 0.55 : 0,audio.currentTime,.3);
    soundBtn.innerHTML=soundOn?'♫ <span>SOUND ON</span>':'♫ <span>SOUND OFF</span>';
  });
})();
