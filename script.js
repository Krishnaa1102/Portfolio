(function(){
  var USER="Krishnaa1102";
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* ready (hero intro) */
  requestAnimationFrame(function(){ setTimeout(function(){document.body.classList.add('ready')},80); });

  /* split headings into animated letters */
  $$('[data-split]').forEach(function(h){
    var txt=h.textContent.trim(), i=0; h.setAttribute('aria-label',txt); h.innerHTML='';
    txt.split(' ').forEach(function(word,wi){
      var w=document.createElement('span'); w.className='w'; w.setAttribute('aria-hidden','true');
      word.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=c;w.appendChild(s)});
      h.appendChild(w); h.appendChild(document.createTextNode(' '));
    });
  });

  /* scroll reveal + counters */
  function count(el){
    var to=+el.dataset.count, plus=el.dataset.plus?'+':'', t0=null, dur=1600;
    function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/dur,1), e=1-Math.pow(1-p,4); el.textContent=Math.round(to*e)+(p===1?plus:''); if(p<1)requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); $$('[data-count]',e.target).forEach(count); if(e.target.dataset.count) count(e.target); io.unobserve(e.target);} });
  },{threshold:.15,rootMargin:'0px 0px -6% 0px'}):null;
  function observe(list){ list.forEach(function(n){ io?io.observe(n):n.classList.add('in'); }); }
  observe($$('.reveal,[data-split]'));

  /* role scrambler */
  var roles=["Software Engineer","Backend Developer · Java + Spring Boot","Full-Stack · MERN + TypeScript","AI Agents & RAG Builder"];
  var rt=$('#rt'), ri=0, chars='!<>-_\\/[]{}—=+*^?#01';
  function scramble(to){
    var from=rt.textContent, len=Math.max(from.length,to.length), q=[], frame=0;
    for(var i=0;i<len;i++){var s=Math.floor(Math.random()*20),e=s+Math.floor(Math.random()*20);q.push({f:from[i]||'',t:to[i]||'',s:s,e:e,c:''});}
    (function up(){
      var out='',done=0;
      q.forEach(function(x){
        if(frame>=x.e){done++;out+=x.t}
        else if(frame>=x.s){ if(!x.c||Math.random()<.28)x.c=chars[Math.floor(Math.random()*chars.length)]; out+=x.c }
        else out+=x.f;
      });
      rt.textContent=out; frame++;
      if(done<q.length) requestAnimationFrame(up);
    })();
  }
  if(reduce){ rt.textContent=roles[0]; } else { scramble(roles[0]); setInterval(function(){ ri=(ri+1)%roles.length; scramble(roles[ri]); },3200); }

  /* marquee */
  var techs=["Java","Spring Boot","React","Node.js","TypeScript","MongoDB","MySQL","PostgreSQL","Docker","AWS","Microservices","REST APIs","RAG","LLMs","AI Agents","System Design"];
  $('#track').innerHTML=techs.concat(techs).map(function(t){return '<span>'+t+'</span>'}).join('');

  /* progress bar + header + active link */
  var bar=$('#bar'), hd=$('#hd'), ls=$$('.links a.l'), secs=ls.map(function(a){return $(a.getAttribute('href'))});
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    hd.classList.toggle('scrolled',scrollY>20);
    var y=scrollY+200,cur=-1; secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
    ls.forEach(function(a,i){a.classList.toggle('active',i===cur)});
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* custom cursor */
  if(fine && !reduce){
    document.body.classList.add('has-cursor');
    var cur=$('#cur'),dot=$('#dot'),mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
    addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)'});
    (function loop(){cx+=(mx-cx)*.16;cy+=(my-cy)*.16;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
    document.addEventListener('pointerover',function(e){ cur.classList.toggle('big',!!e.target.closest('a,button,.tags span')) });
  }

  /* spotlight, tilt, magnetic (event delegation) */
  document.addEventListener('pointermove',function(e){
    var sp=e.target.closest&&e.target.closest('.spot');
    if(sp){var r=sp.getBoundingClientRect();sp.style.setProperty('--mx',(e.clientX-r.left)+'px');sp.style.setProperty('--my',(e.clientY-r.top)+'px');}
    if(reduce||!fine)return;
    var t=e.target.closest('.card,#tiltP');
    if(t){var b=t.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5,m=t.id==='tiltP'?12:9;
      t.style.transform='rotateY('+(px*m)+'deg) rotateX('+(-py*m)+'deg)';}
    var g=e.target.closest('.mag');
    if(g){var q=g.getBoundingClientRect();g.style.transform='translate('+((e.clientX-q.left-q.width/2)*.25)+'px,'+((e.clientY-q.top-q.height/2)*.35)+'px)';}
  });
  document.addEventListener('pointerout',function(e){
    var t=e.target.closest&&e.target.closest('.card,#tiltP,.mag'); if(t&&!t.contains(e.relatedTarget))t.style.transform='';
  });

  /* particle network */
  var cv=$('#fx');
  if(!reduce && cv.getContext){
    var c=cv.getContext('2d'),W,H,P=[],M={x:-999,y:-999},dpr=Math.min(devicePixelRatio||1,2),run=true;
    function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';c.setTransform(dpr,0,0,dpr,0,0);
      var n=Math.min(95,Math.floor(W*H/17000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.5+.6});}
    size(); addEventListener('resize',size);
    addEventListener('pointermove',function(e){M.x=e.clientX;M.y=e.clientY});
    document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)draw()});
    function draw(){
      if(!run)return; c.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){
        var p=P[i]; p.x+=p.vx;p.y+=p.vy; if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
        var dx=p.x-M.x,dy=p.y-M.y,d=Math.hypot(dx,dy);
        if(d<140){p.x+=dx/d*1.6;p.y+=dy/d*1.6;}
        c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fillStyle='rgba(180,200,255,.75)';c.fill();
        for(var j=i+1;j<P.length;j++){var q=P[j],l=Math.hypot(p.x-q.x,p.y-q.y);
          if(l<125){c.strokeStyle='rgba(124,92,255,'+(1-l/125)*.35+')';c.lineWidth=.7;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();}}
        if(d<170){c.strokeStyle='rgba(0,229,255,'+(1-d/170)*.6+')';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(M.x,M.y);c.stroke();}
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* projects (live from GitHub, with fallback) */
  var FEATURED=[{name:"NEXUS AI",desc:"Enterprise AI operations and workflow automation platform: React + TypeScript client, Node/Express server, MongoDB Atlas vector search, OpenAI + LangChain.js, Redis/BullMQ and Docker.",lang:"TypeScript",url:"https://github.com/"+USER,status:"In progress"}];
  var FALLBACK=[
    {name:"CodeCast",desc:"JavaScript project. Open the repository for details.",lang:"JavaScript",url:"https://github.com/"+USER+"/CodeCast"},
    {name:"django-ai-assistant",desc:"AI assistant built with Django and Python.",lang:"Python",url:"https://github.com/"+USER+"/django-ai-assistant"},
    {name:"BlinkitCloneBE",desc:"Backend for a Blinkit-style quick-commerce application.",lang:"JavaScript",url:"https://github.com/"+USER+"/BlinkitCloneBE"},
    {name:"ai-front-desk",desc:"AI front-desk application (fork).",lang:"TypeScript",url:"https://github.com/"+USER+"/ai-front-desk",fork:true}
  ];
  var grid=$('#grid');
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pretty(n){return n.replace(/[-_]+/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2')}
  function card(p,i){
    var tag=p.status?'<span class="tag live">'+esc(p.status)+'</span>':(p.fork?'<span class="tag">fork</span>':'<span class="tag">repo</span>');
    return '<a class="spot card reveal" style="--d:'+((i%3)*.08)+'s" href="'+esc(p.url)+'" target="_blank" rel="noopener">'
      +'<div class="top"><span class="num">'+String(i+1).padStart(2,'0')+'</span>'+tag+'</div>'
      +'<h3>'+esc(p.name.indexOf(' ')>-1?p.name:pretty(p.name))+'</h3>'
      +'<p>'+esc(p.desc||'No description yet. Open the repository for details.')+'</p>'
      +'<div class="meta">'+(p.lang?'<span><i class="dot"></i>'+esc(p.lang)+'</span>':'')+(p.stars?'<span>★ '+p.stars+'</span>':'')+'<span class="go">view <b>→</b></span></div></a>';
  }
  function render(list){ grid.innerHTML=list.map(card).join(''); observe($$('.reveal',grid)); }
  function fromApi(r){return r.filter(function(x){return x.name.toLowerCase()!==USER.toLowerCase()&&!x.archived}).sort(function(a,b){return (b.stargazers_count-a.stargazers_count)||(new Date(b.pushed_at)-new Date(a.pushed_at))}).map(function(x){return {name:x.name,desc:x.description,lang:x.language,url:x.html_url,stars:x.stargazers_count,fork:x.fork}})}
  var cached=null; try{cached=JSON.parse(sessionStorage.getItem('gh_repos')||'null')}catch(e){}
  if(cached){render(FEATURED.concat(cached))}
  else{
    render(FEATURED.concat(FALLBACK));
    fetch('https://api.github.com/users/'+USER+'/repos?per_page=100&sort=updated').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
      var l=fromApi(d); if(!l.length)return; try{sessionStorage.setItem('gh_repos',JSON.stringify(l))}catch(e){} render(FEATURED.concat(l));
    }).catch(function(){});
  }

  $('#yr').textContent=new Date().getFullYear();
})();
