const $$=s=>[...document.querySelectorAll(s)];
const cur=document.createElement('div');cur.className='cur';document.body.appendChild(cur);
const pg=document.createElement('div');pg.className='prog';document.body.appendChild(pg);
addEventListener('pointermove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
$$('.cell.hov,[data-cur]').forEach(el=>{el.addEventListener('pointerenter',()=>cur.classList.add('big'));el.addEventListener('pointerleave',()=>cur.classList.remove('big'))});
$$('.btn').filter(b=>b.parentElement.querySelectorAll('.btn').length<2).forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.16}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
addEventListener('scroll',()=>{pg.style.transform=`scaleX(${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)})`},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n,s=el.dataset.s||'',t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1500),v=Math.round(n*(1-Math.pow(1-k,4)));el.textContent=v.toLocaleString()+(k===1?s:'');if(k<1)requestAnimationFrame(f)})(t0);io2.unobserve(el)}));$$('[data-n]').forEach(el=>io2.observe(el));

const MAP={'Home':'K-home-full-A-plus-story.html','Test centre':'L-test-centre.html','Study':'M-study-hub.html','AI desk':'N-ai-desk.html','Analytics':'P-analytics.html','Pricing':'O-pricing.html','Review':'R-review.html','Tools':'T-tools.html','Interview':'U-interview.html','GATE CS':'Q-profile.html','Sign in':'Q-profile.html'};
$$('nav a').forEach(a=>{const t=a.textContent.trim();if(MAP[t])a.setAttribute('href',MAP[t])});

function rollify(el){const t=el.textContent.trim();if(!t||el.children.length&&!el.classList.contains('roll'))return;el.className=(el.className+' rl').trim();el.innerHTML=[...t].map((c,i)=>`<span class="c"><i style="--i:${i}" data-t="${c===' '?'\u00a0':c}">${c===' '?'\u00a0':c}</i></span>`).join('')}
$$('nav.top li a, .btn > span:first-child').forEach(rollify);
