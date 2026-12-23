(() => {
 const c=document.getElementById('scene'),x=c.getContext('2d'),tag=document.getElementById('seasonTag');
 const W=360,H=500; let t=0,particles=[];
 const seasons=[{name:'WINTER',sky:['#182b50','#8294b5'],cliff:'#806e72',tree:'#e9eff7',ground:'#dce5f0',water:'#b9d8ef',leaf:'#eef5ff'},{name:'SPRING',sky:['#7bb9df','#d9e7ec'],cliff:'#a9785c',tree:'#f2a6c9',ground:'#80b56f',water:'#a9e5ed',leaf:'#f7b7d5'},{name:'SUMMER',sky:['#55a6d5','#d9f0dc'],cliff:'#b7784c',tree:'#438b52',ground:'#6ca65e',water:'#a4e8f3',leaf:'#62a85e'},{name:'AUTUMN',sky:['#344c69','#e3a56f'],cliff:'#98644c',tree:'#d88945',ground:'#a77b4d',water:'#a8d9e8',leaf:'#e59a48'}];
 function rect(a,b,w,h,col){x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))}
 function line(points,col,width=1){x.strokeStyle=col;x.lineWidth=width;x.beginPath();points.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
 function rng(n){return (Math.sin(n*127.1+3.7)*43758.5453)%1}
 function draw(){let phase=(t/950)%4,si=Math.floor(phase),s=seasons[si],night=(Math.floor(t/475)%2)===1;let sky=x.createLinearGradient(0,0,0,500);sky.addColorStop(0,night?'#111a36':s.sky[0]);sky.addColorStop(1,night?'#4a5675':s.sky[1]);x.fillStyle=sky;x.fillRect(0,0,W,H);
 // stars / moon or sun
 if(night){for(let i=0;i<36;i++){let a=(i*47)%W,b=(i*71)%210;rect(a,b,2,2,'#e9edff')}rect(270,48,30,30,'#f1edcf');rect(278,42,30,30,night?'#202c4a':'#f1edcf')}else{rect(270,42,28,28,'#fff0bd')}
 // distant pine silhouettes
 for(let i=0;i<12;i++){let a=i*33-8;rect(a,112,4,75,night?'#23364a':'#42634f');rect(a-8,125,20,5,night?'#23364a':'#42634f');rect(a-5,110,14,5,night?'#23364a':'#42634f')}
 // canyon walls
 rect(0,105,104,265,s.cliff);rect(256,105,104,265,night?'#343c59':s.cliff);
 for(let i=0;i<24;i++){let y=115+i*10;line([[0,y],[18+(i%4)*9,y-3],[48,y+3],[83,y-2],[103,y+2]],i%2?'#503f49':'#c08a69',2);line([[258,y+2],[286,y-2],[320,y+3],[359,y-1]],i%2?'#4c4658':'#c18b69',2)}
 // waterfall cliff lip and stream
 rect(102,104,156,15,night?'#4a536b':'#b7c6be');
 for(let j=0;j<7;j++){let xx=112+j*21+Math.sin(t/35+j)*3;rect(xx,117,12,235,j%2?'#b7dff0':'#d8eff7');rect(xx+4,117,3,235,night?'#7e9fca':'#ffffff')}
 // water mist and pool
 rect(78,345,205,18,night?'#899bb9':'#d8eef2');rect(91,360,178,24,s.water);for(let i=0;i<13;i++)rect(90+i*14,354+(i%3)*6,8,2,'#efffff');
 // bank
 rect(0,383,360,117,s.ground);rect(0,380,360,5,night?'#566a64':'#b5d18e');
 // tree left with trunk and branches
 rect(54,280,9,104,'#604333');line([[58,330],[35,294],[24,277]],'#604333',5);line([[59,320],[81,292],[91,276]],'#604333',4);line([[58,302],[48,274]],'#604333',3);
 for(let i=0;i<38;i++){let a=22+(i*19%78),b=238+(i*31%78);rect(a,b,12+(i%3)*3,9+(i%2)*4,s.leaf);if(si===0){rect(a+3,b+3,5,3,'#ffffff')}}
 // bench
 rect(126,399,111,5,'#70482f');rect(132,409,100,5,'#895a39');rect(142,414,6,24,'#523c31');rect(216,414,6,24,'#523c31');rect(122,396,7,18,'#523c31');rect(235,396,7,18,'#523c31');
 // elderly couple seated together (pixel sprites)
 // grandpa: grey hair, coat, head, shoulders, legs
 rect(159,372,13,15,'#d7b58e');rect(157,368,16,6,'#d8d7d0');rect(158,365,5,5,'#eeeeea');rect(169,378,3,3,'#51413c');rect(156,387,19,19,'#53677a');rect(153,392,5,12,'#53677a');rect(171,392,5,12,'#53677a');rect(158,405,7,12,'#4b4548');rect(168,405,7,12,'#4b4548');rect(157,417,10,3,'#292d39');rect(168,417,10,3,'#292d39');
 // grandma leaning gently toward him
 rect(181,372,13,15,'#e7bd9e');rect(179,368,16,6,'#eee2d4');rect(180,365,6,5,'#f4eee6');rect(190,378,3,3,'#51413c');rect(178,387,20,19,'#a65d79');rect(175,392,5,12,'#a65d79');rect(194,392,5,12,'#a65d79');rect(180,405,7,12,'#574653');rect(190,405,7,12,'#574653');rect(179,417,10,3,'#292d39');rect(190,417,10,3,'#292d39');
 // little hands touching on bench
 rect(174,394,8,4,'#e5bd9d');
 // foreground flowers/snow
 for(let i=0;i<28;i++){let a=(i*53+17)%360,b=432+(i*29%60);if(si===0){rect(a,b,2,3,'#f4f7ff')}else{rect(a,b,3,3,i%2?'#fff0d2':'#f3c2d8')}}
 // seasonal drifting particles
 if(t%3===0)particles.push({x:Math.random()*360,y:-5,v:0.8+Math.random()*1.1,dx:-.35+Math.random()*.7});particles=particles.filter(p=>p.y<505);particles.forEach(p=>{p.y+=p.v;p.x+=p.dx;rect(p.x,p.y,3,3,si===0?'#f4f7ff':si===1?'#ffd4e5':si===3?'#e9a35d':'#d7f3ff')});
 tag.textContent=s.name+' · '+(night?'NIGHT':'DAY');t++;requestAnimationFrame(draw)}
 draw();
 const btn=document.getElementById('musicBtn'),player=document.getElementById('player');let loaded=false;
 btn.addEventListener('click',()=>{if(!loaded){const f=document.createElement('iframe');f.title='I Love You 3000 by Stephanie Poetri';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.src='https://www.youtube-nocookie.com/embed/cPkE0IbDVs4?autoplay=1&playsinline=1';player.appendChild(f);player.hidden=false;loaded=true;btn.textContent='♫ Music player';}else{player.hidden=!player.hidden;btn.textContent=player.hidden?'♫ Show music player':'♫ Music player';}});
})();
