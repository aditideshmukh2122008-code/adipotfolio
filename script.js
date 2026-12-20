/* =========================================================
   EDIT YOUR CONTENT HERE. Everything on the site comes from D.
   Text in [square brackets] is a placeholder: replace it.
   Empty "" links hide their buttons. Never add what isn't true.
   ========================================================= */
const PHOTO="images/profile.jpg"; // profile photo (embedded). To swap, replace this string with a new image URL.
const D={
 name:"Aditi Santosh Deshmukh",
 roles:["AI & Data Science Student","Aspiring Developer","Python Learner","Future Software Engineer"],
 intro:"Hello! I’m Aditi, an Artificial Intelligence and Data Science student passionate about programming, technology, and building meaningful digital experiences. I’m continuously exploring new technologies, strengthening my technical foundation, and transforming ideas into practical projects.",
 status:"First-year B.Tech · Learning Python & web development",
 resume:"", // e.g. "resume.pdf" once you host one
 about:["I’m Aditi Santosh Deshmukh, a first-year B.Tech student specializing in Artificial Intelligence and Data Science.","I’m passionate about exploring the world of technology and discovering how programming can turn creative ideas into meaningful solutions.","Currently, I’m developing my programming foundation through Python and exploring web development using HTML, CSS, and JavaScript.","I believe that learning becomes more meaningful when knowledge is applied through real projects. That’s why I enjoy experimenting with technologies, developing websites, and continuously challenging myself to learn something new.","My long-term vision is to become a skilled developer and contribute to innovative technology-driven solutions."],
 cards:[["🧭","Who I Am","A first-year AI & Data Science B.Tech student."],["🔭","What I Explore","AI, machine learning, data science and web development."],["📘","What I’m Learning","Python, HTML, CSS and JavaScript."],["🚀","Where I’m Heading","Skilled software developer building real-world apps."]],
 skills:[
  {t:"Programming Languages",i:"🐍",items:[["Python","Beginner"]]},
  {t:"Web Development",i:"🌐",items:[["HTML","Learning"],["CSS","Learning"],["JavaScript","Learning"]]},
  {t:"Areas of Interest",i:"🧠",tags:["Artificial Intelligence","Machine Learning","Data Science","Frontend Development","Software Development"]},
  {t:"Professional Skills",i:"🤝",tags:["Problem Solving","Creative Thinking","Team Collaboration","Communication","Continuous Learning"]}],
 /* To add a project, copy one object below and edit it. */
 projects:[], /* removed for now; copy an entry back here and unhide the projects section to re-add
  {title:"Faculty Portfolio Website",cat:"Web Development",icon:"🎓",c1:"#2878FF",c2:"#35D5FF",status:"In progress",
   desc:"A professional faculty portfolio website designed to showcase an academic professional’s profile, educational background, expertise, achievements, and professional information through a modern digital experience.",
   overview:"Showcases an academic professional’s profile, background, expertise and achievements online.",
   objective:"[Add the problem or objective this project solves]",design:"[Describe your design approach]",
   tech:["HTML","CSS","JavaScript"],contribution:"[Describe your contribution]",
   features:["Profile and educational background","Expertise and achievements","Professional information","Modern, responsive layout"],
   shots:[],live:"",repo:""},
  {title:"Personal Portfolio Website",cat:"Personal Branding / Web Development",icon:"✨",c1:"#9254F5",c2:"#2878FF",status:"In progress",
   desc:"A personal portfolio website developed to represent my professional identity, technical interests, skills, projects, learning journey, and future career aspirations.",
   overview:"Represents my identity, interests, skills, projects, learning journey and aspirations.",
   objective:"Present who I am and what I’m learning in one place that can grow with me.",design:"[Describe your design inspiration]",
   tech:["HTML","CSS","JavaScript"],contribution:"[Describe your development process]",
   features:["Dark and light themes","Responsive navigation","Projects, journey and goals sections","Contact form with validation"],
   shots:[],live:"",repo:""}] */
 journey:[
  ["🎓","Beginning My B.Tech Journey","Started my academic journey in Artificial Intelligence and Data Science.","Started"],
  ["🐍","Programming Fundamentals","Exploring Python and developing programming logic.","Learning"],
  ["🌐","Exploring Web Development","Learning HTML, CSS, and JavaScript through practical website development.","Learning"],
  ["🛠","Building My First Projects","Applying my knowledge through practical website development.","In progress"],
  ["🤖","Exploring Artificial Intelligence","Working towards understanding AI, machine learning, and data science concepts.","Exploring"],
  ["🔮","Future Technical Development","Planning to strengthen my technical foundation, build advanced applications, and participate in technical competitions and hackathons.","Future plan"]],
 edu:{degree:"Bachelor of Technology (B.Tech)",branch:"Artificial Intelligence and Data Science",year:"First Year",college:"Dr. D. Y. Patil College of Engineering and Innovation, Pune"},
 goals:["Develop strong programming fundamentals.","Become proficient in Python.","Master modern web development.","Learn Artificial Intelligence and Machine Learning.","Develop practical Data Science knowledge.","Build innovative real-world projects.","Participate in hackathons and technical competitions.","Collaborate with other developers.","Become a confident and capable software developer."],
 /* Add real entries as {name,org,date,image,link}. Leave a list empty to show the empty state. */
 ach:{"Certifications":[],"Workshops":[],"Hackathons":[],"Competitions":[],"Academic Achievements":[],"Technical Recognitions":[]},
 exploring:[["🐍","Python Programming","Building logic and fundamentals."],["⚡","JavaScript","Making pages interactive."],["🎨","Frontend Development","Crafting responsive interfaces."],["🤖","Artificial Intelligence","Understanding how machines learn."],["📈","Machine Learning","Learning from data."],["🗄","Data Science","Turning data into insight."]],
 email:"aditideshmukh2122008@gmail.com", linkedin:"https://www.linkedin.com/in/aditi-deshmukh-28650543a?utm_source=share_via&utm_content=profile&utm_medium=member_android", github:"https://github.com/aditideshmukh2122008-code" // fill in; empty values show "[Add ...]"
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const NAV=[["home","Home"],["about","About"],["skills","Skills"],["journey","Journey"],["education","Education"],["goals","Goals"],["contact","Contact"]];
$$('.ph').forEach(i=>i.src=PHOTO);
$('#links').innerHTML=NAV.map(n=>`<a href="#${n[0]}">${n[1]}</a>`).join('');
$('#fn').innerHTML=NAV.map(n=>`<a href="#${n[0]}">${n[1]}</a>`).join('');
$('#hn').textContent=D.name.toUpperCase();$('#hi').textContent=D.intro;$('#hs').textContent=D.status;
$('#abt').innerHTML=D.about.map(p=>`<p>${esc(p)}</p>`).join('')+`<div class="ic4">${D.cards.map(c=>`<div class="card"><span class="em">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('')}</div>`;
$('#sk').innerHTML=D.skills.map(s=>`<div class="card rv"><h3>${s.i} ${s.t}</h3>${s.items?s.items.map(i=>`<div class="it"><span>${i[0]}</span><span class="lv">${i[1]}</span></div>`).join(''):`<div class="pl">${s.tags.map(t=>`<span>${t}</span>`).join('')}</div>`}</div>`).join('');
$('#pj').innerHTML=D.projects.map((p,i)=>`<article class="card pj rv" tabindex="0" data-i="${i}" role="button" aria-label="Open details: ${esc(p.title)}"><div class="th" style="background:linear-gradient(135deg,${p.c1},${p.c2})"><span style="position:relative;z-index:1">${p.icon}</span></div><div class="pb"><div><span class="tag">${p.cat}</span><h3 style="margin-top:4px">${p.title}</h3></div><span class="badge">● ${p.status}</span><p>${p.desc}</p><div class="chips">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><div class="row">${btn(p.live,'View Project')}${btn(p.repo,'GitHub')}<span class="btn" style="border:0;color:var(--cy)">Details</span></div></div></article>`).join('');
function btn(u,l){return u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${l}</a>`:`<span class="btn" style="opacity:.5;cursor:not-allowed" title="Link not added yet">${l} (soon)</span>`}
$('#tl').innerHTML=D.journey.map((j,i)=>`<div class="ms card rv ${i==5?'fu':''}"><span class="tag ${i==5?'f':''}">${j[0]} Step ${i+1} · ${j[3]}</span><h3>${j[1]}</h3><p>${j[2]}</p></div>`).join('');
const E=D.edu;$('#edu').innerHTML=`<div class="em">🎓</div><dl><dt>Degree</dt><dd>${E.degree}</dd><dt>Branch</dt><dd>${E.branch}</dd><dt>Current year</dt><dd>${E.year}</dd><dt>College</dt><dd>${E.college}</dd></dl>`;
$('#gn').innerHTML=D.goals.map(g=>`<div class="card rv">${g}</div>`).join('');
$('#ach').innerHTML=Object.entries(D.ach).map(([k,v])=>`<div class="card rv"><h3 style="font-size:1.05rem;margin-bottom:12px">${k}</h3>${v.length?v.map(a=>`<div class="it" style="display:block"><b>${esc(a.name)}</b><br><small style="color:var(--tx2)">${esc(a.org||'')} ${esc(a.date||'')}</small>${a.link?` <a class="tag" href="${esc(a.link)}" target="_blank" rel="noopener">Verify</a>`:''}</div>`).join(''):`<div class="empty"><b>Nothing added yet</b>Add real entries in the data file.</div>`}</div>`).join('');
$('#ex').innerHTML=D.exploring.map(x=>`<div class="card rv"><span class="em">${x[0]}</span><h3 style="font-size:1.05rem">${x[1]}</h3><p>${x[2]}</p></div>`).join('');
const L=[["✉","Email",D.email,D.email&&"mailto:"+D.email],["in","LinkedIn",D.linkedin,D.linkedin],["⌥","GitHub",D.github,D.github]];
$('#cl').innerHTML=L.map(l=>`<a href="${l[3]?esc(l[3]):'#contact'}" ${l[3]&&l[1]!='Email'?'target="_blank" rel="noopener"':''}><span class="em">${l[0]}</span><span><small>${l[1]}</small>${l[2]?esc(l[2]):`<span class="ph0">[Add ${l[1]}${l[1]=='Email'?'':' URL'}]</span>`}</span></a>`).join('');
$('#fs').innerHTML=L.slice(1).map(l=>l[3]?`<a href="${esc(l[3])}" target="_blank" rel="noopener">${l[1]}</a>`:`<span style="opacity:.6">${l[1]} (add link)</span>`).join('');
$('#yr').textContent=new Date().getFullYear();
/* project modal */
const md=$('#md'),mb=$('#mb');
function open(i){const p=D.projects[i];const li=a=>a.map(x=>`<li>${x}</li>`).join('');
mb.innerHTML=`<button class="ic x" aria-label="Close">✕</button><span class="tag">${p.cat} · ${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p><h4>Overview</h4><p>${p.overview}</p><h4>Objective</h4><p>${p.objective}</p><h4>Design approach</h4><p>${p.design}</p><h4>My contribution</h4><p>${p.contribution}</p><h4>Technologies</h4><div class="chips">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><h4>Key features</h4><ul>${li(p.features)}</ul><h4>Screenshots</h4>${p.shots.length?p.shots.map(s=>`<img src="${esc(s)}" alt="" loading="lazy">`).join(''):'<div class="empty">[Add screenshots in the data file]</div>'}<div class="row" style="margin-top:20px">${btn(p.live,'Live website')}${btn(p.repo,'GitHub repository')}</div>`;
md.classList.add('open');mb.querySelector('.x').focus();mb.querySelector('.x').onclick=close}
function close(){md.classList.remove('open')}
$$('.pj').forEach(c=>{c.onclick=()=>open(c.dataset.i);c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();open(c.dataset.i)}}});
md.onclick=e=>{if(e.target==md)close()};addEventListener('keydown',e=>{if(e.key=='Escape')close()});
/* nav */
const nav=$('#nav'),tp=$('#top'),links=$('#links'),bg=$('#bg');
addEventListener('scroll',()=>{nav.classList.toggle('sc',scrollY>30);tp.classList.toggle('show',scrollY>600)},{passive:true});
tp.onclick=()=>scrollTo({top:0,behavior:'smooth'});
bg.onclick=()=>{const o=links.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
links.onclick=e=>{if(e.target.tagName=='A'){links.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
NAV.forEach(n=>so.observe(document.getElementById(n[0])));
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>ro.observe(e));
/* resume (honest: only works once a file is set) */
function toast(t){const o=$('#ok');o.style.display='block';o.textContent=t}
$('#resume').onclick=e=>{if(D.resume){e.currentTarget.href=D.resume;e.currentTarget.setAttribute('download','')}else{e.preventDefault();location.hash='contact';toast('Resume not added yet. Set "resume" in the data file.')}};
/* theme */
const th=$('#theme');
function setT(t){document.documentElement.dataset.theme=t;th.textContent=t=='light'?'☾':'☀';try{localStorage.setItem('asd-theme',t)}catch(e){}}
let t0='dark';try{t0=localStorage.getItem('asd-theme')||'dark'}catch(e){}setT(t0);
th.onclick=()=>setT(document.documentElement.dataset.theme=='light'?'dark':'light');
/* typed roles */
const ty=$('#ty');let ri=0,ci=0,del=false;
(function tick(){const w=D.roles[ri];ty.textContent=w.slice(0,ci);
if(!del&&ci==w.length){del=true;return setTimeout(tick,1600)}
if(del&&ci==0){del=false;ri=(ri+1)%D.roles.length}
ci+=del?-1:1;setTimeout(tick,del?35:70)})();
/* form */
const rules={n:v=>v.trim().length<2&&"Enter your full name (2+ characters).",e:v=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)&&"Enter a valid email, like name@example.com.",s:v=>v.trim().length<3&&"Enter a subject (3+ characters).",m:v=>v.trim().length<10&&"Write a message of at least 10 characters."};
$('#f').onsubmit=ev=>{ev.preventDefault();let bad=0;
for(const k in rules){const m=rules[k]($('#'+k).value);$(`[data-e=${k}]`).textContent=m||'';$('#'+k).classList.toggle('inv',!!m);bad+=!!m}
if(bad)return;
if(!D.email)return toast('Your message looks good, but no email is set up yet, so nothing was sent. Add an email in the data file to enable sending.');
const u=`mailto:${D.email}?subject=${encodeURIComponent($('#s').value)}&body=${encodeURIComponent($('#m').value+'\n\n'+$('#n').value+' ('+$('#e').value+')')}`;
toast('Opening your email app to send this message…');location.href=u};
/* particles */
const cv=$('#cv'),cx=cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(60,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
rs();addEventListener('resize',rs);
const mq=matchMedia('(prefers-reduced-motion:reduce)').matches;let vis=true;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
(function dr(){if(vis&&!mq){cx.clearRect(0,0,W,H);P.forEach((a,i)=>{a.x=(a.x+a.vx+W)%W;a.y=(a.y+a.vy+H)%H;cx.fillStyle='rgba(53,213,255,.7)';cx.fillRect(a.x,a.y,2,2);for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.strokeStyle=`rgba(146,84,245,${.3*(1-d/120)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}})}requestAnimationFrame(dr)})();
/* cursor (fine pointers only) */
if(matchMedia('(pointer:fine)').matches){const c=$('#cur');addEventListener('mousemove',e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
document.addEventListener('mouseover',e=>c.classList.toggle('h',!!e.target.closest('a,button,.pj,input,textarea')))}
/* loader */
addEventListener('load',()=>setTimeout(()=>$('#ld').classList.add('hide'),500));
setTimeout(()=>$('#ld').classList.add('hide'),2500);