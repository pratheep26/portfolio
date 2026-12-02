// Add your verified contact details here. Leave unknown values empty.
const profile = { email: "pratheep.ponnusamy@gmail.com", linkedin: "https://www.linkedin.com/in/pratheep-ponnusamy/", github: "", resume: "" };
const menu = document.getElementById("menu"), links = document.getElementById("links");
menu.addEventListener("click", () => { const open = links.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); });
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }));
document.getElementById("year").textContent = new Date().getFullYear();
const contacts = [["GitHub",profile.github],["Download resume",profile.resume]];
contacts.forEach(([label,url]) => { if (!url) return; const a=document.createElement("a"); a.className="btn secondary"; a.href=url; a.textContent=label; if(label==="Download resume") a.download=""; document.getElementById("contactLinks").append(a); });
if(contacts.some(c=>c[1])) document.getElementById("contactNote").hidden=true;
document.getElementById("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("sample").textContent);document.getElementById("copy").textContent="Copied!";}catch{document.getElementById("copy").textContent="Select code to copy";}});

// Progressive enhancement: content stays visible without JavaScript.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:0.06});
 document.querySelectorAll('main section:not(.hero), .stats').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.scroll-progress').style.width=(max>0?scrollY/max*100:0)+'%';let active='';document.querySelectorAll('main section').forEach(s=>{if(s.getBoundingClientRect().top<=150)active=s.id;});links.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active));}
addEventListener('scroll',updateScroll,{passive:true});addEventListener('resize',updateScroll);updateScroll();

const motion=document.querySelector('.motion-toggle');motion.addEventListener('click',()=>{const paused=document.body.classList.toggle('paused');motion.textContent=paused?'▶ Resume motion':'Ⅱ Pause motion';motion.setAttribute('aria-pressed',String(paused));});
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){document.querySelectorAll('.grid article,.contact-grid>a,.contact-grid>div').forEach(card=>{card.addEventListener('pointermove',e=>{if(document.body.classList.contains('paused'))return;const r=card.getBoundingClientRect();card.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*5)+'deg');card.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*5)+'deg');});card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});});}

(()=>{const c=document.querySelector('.ambient canvas'),ctx=c.getContext('2d');if(!ctx||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let w,h,pts=[],mx=-999,my=-999;function resize(){w=c.width=innerWidth;h=c.height=innerHeight;pts=Array.from({length:Math.min(65,Math.floor(w/20)+15)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}));}resize();addEventListener('resize',resize);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});function draw(){requestAnimationFrame(draw);if(document.body.classList.contains('paused')||document.hidden)return;ctx.clearRect(0,0,w,h);for(let i=0;i<pts.length;i++){const a=pts[i];a.x=(a.x+a.vx+w)%w;a.y=(a.y+a.vy+h)%h;ctx.fillStyle='#93c5fd66';ctx.fillRect(a.x,a.y,2,2);for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<125){ctx.strokeStyle=`rgba(96,185,245,${.22*(1-d/125)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}if(Math.hypot(a.x-mx,a.y-my)<160){ctx.strokeStyle='#93c5fd44';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mx,my);ctx.stroke();}}}draw();})();
