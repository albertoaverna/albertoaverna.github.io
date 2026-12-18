const $=s=>document.querySelector(s), page=$('#page'), link=id=>'https://pubmed.ncbi.nlm.nih.gov/'+id+'/',esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function draw(el){
 const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,2);el.width=w*d;el.height=h*d;
 const ctx=el.getContext('2d');ctx.scale(w*d/480,h*d/260);
 const k=Number(el.dataset.seed),{sin,cos,exp}=Math;
 for(let j=0;j<2;j++){
 const color=j?'255,145,51':'44,170,255';
 for(let i=0;i<32;i++){
 ctx.beginPath();
 for(let x=0;x<=480;x++){
 const u=x/480, t=i/31, a=exp(-(((u-.52)/.34)**2));
 const y=130+a*(sin(u*(10+k%8)+k*.4+3*t+j*2)*64+cos(21*u-3*t+k)*26+47*(t-.5))+13*sin(u*12+2*t);
 ctx.lineTo(x,y)
 }
 ctx.strokeStyle='rgba('+color+','+(i===12?1:.33)+')';ctx.lineWidth=i===12?3:1;ctx.shadowBlur=i===12?12:0;ctx.shadowColor='rgb('+color+')';ctx.stroke()
 }
 }
}
function redraw(){document.querySelectorAll('canvas').forEach(draw)}
let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(redraw,120)});
const art=id=>'<div class="pic">'+(figures[id]?'<img loading="lazy" src="'+esc(figures[id].src)+'" alt="'+esc(figures[id].alt)+'">':'<canvas aria-hidden="true" data-seed="'+id%29+'"></canvas>')+'</div>';
function editor(id){
 if(!settings.preview||location.hash!=='#publications')return '';
 return `<details lang="it"><summary>Prova una figura · PMID ${id}</summary><input aria-label="Immagine per ${id}" type="file" accept="image/png,image/jpeg,image/webp"><p>Anteprima solo locale. Per conservarla su GitHub aggiungi il file in dist/figures/ con il nome ${id}.png, .jpg o .webp.</p></details>`
}
page.addEventListener('change',e=>{
 if(e.target.type!=='file')return;
 const f=e.target.files[0];if(!f||!['image/png','image/jpeg','image/webp'].includes(f.type))return;
 const im=new Image();im.alt='Anteprima locale';im.onload=()=>URL.revokeObjectURL(im.src);im.src=URL.createObjectURL(f);e.target.closest('article').querySelector('.pic').replaceChildren(im)
});
const paper=([id,y,j,t,a])=>'<article class="entry">'+art(id)+'<div><small>'+y+' &nbsp; / &nbsp; '+esc(j)+'</small><h3><a href="'+link(id)+'">'+esc(t)+'</a></h3>'+(a?'<p>'+esc(a).replace(/\bAverna A\b/g,'<strong>Averna A</strong>')+'</p>':'')+'<a href="'+link(id)+'">View on PubMed</a>'+editor(id)+'</div></article>';
const profiles='<div class="profiles"><a href="https://orcid.org/0000-0001-9738-1281">ORCID</a><a href="https://www.scopus.com/authid/detail.uri?authorId=57219912392">Scopus</a><a href="https://pubmed.ncbi.nlm.nih.gov/?term=Averna+Alberto%5BFull+Author+Name%5D">PubMed</a><a href="https://www.researchgate.net/profile/Alberto_Averna">ResearchGate</a></div>';
const home=()=>`<div class="identity">
<h1>ALBERTO AVERNA, <span>PhD</span></h1>
<div class="discipline">Neuroengineer <i></i> Neuroscientist</div></div>
<div class="cover"><img src="cover.jpg" width="1400" height="350" fetchpriority="high" alt="Brain signals, a deep brain stimulation electrode and wearable sensors tracking movement and sleep"></div>
<section class="welcome"><p>${esc(intro)}</p><div class="actions"><a class="cta" href="#research">Explore research</a><a class="cta secondary" href="#publications">Publications</a></div></section>
<div class="band"><section><div><img class="portrait" width="176" height="176" src="alberto-averna.jpg" alt="Alberto Averna"><small>About me</small><h2>Learning the brain’s language</h2>${profiles}</div>
<div class="prose">${bio.map(t=>'<p>'+esc(t)+'</p>').join('')}</div></section></div>
<section><div class="row"><h2>Selected publications</h2><a class="textlink" href="#publications">Browse publications</a></div>${papers.filter(p=>[42648906,41556550,40079832].includes(+p[0])).map(paper).join('')}</section>`;
function research(){return `<section><small>Research</small><h1>From signals to stimulation</h1><div class="cover"><img src="cover.jpg" width="1400" height="350" alt="From neural recordings to personalised stimulation"></div><div class="split" style="width:100%"><div class="lead">How can a stimulator tell when someone needs more or less stimulation?</div><div class="prose"><p>Brain activity changes as we move, rest and sleep. I study how to distinguish these everyday changes from those linked to symptoms or medication.</p><p>I combine recordings from implanted devices with measures of movement, muscle activity and sleep, both in the clinic and at home.</p></div></div>
${[['Adaptive deep brain stimulation','I study which changes in brain activity could help a stimulator adjust to a person’s changing needs throughout the day.',40079832],['Neural dynamics of movement','I investigate how activity spreads through the subthalamic nucleus during movement and how these patterns relate to motor symptoms.',41556550],['Sleep and everyday life','I combine long-term recordings from implanted devices with wearable data to understand how sleep alters signals used to guide stimulation.',42648906]].map(([t,p,id])=>'<article class="entry">'+art(id)+'<div><h3>'+t+'</h3><p>'+p+'</p><a href="'+link(id)+'">Read the study</a></div></article>').join('')}</section>`}
function publications(){
 page.innerHTML=`<section><small>Research archive</small><h1>Publications</h1>${profiles}<div class="tools"><input id="q" type="search" aria-label="Search papers" placeholder="Search by title, author, journal or PMID"><select id="year" aria-label="Publication year"><option value="">All years</option>${[...new Set(papers.map(p=>p[1]))].sort((a,b)=>b-a).map(y=>'<option>'+y+'</option>').join('')}</select><select id="order" aria-label="Sort by date"><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></div><div id="count" tabindex="-1" aria-live="polite"></div><div class="pager"></div><div id="list"></div><div class="pager"></div></section>`;
 function update(n=1){
  const rows=papers.filter(p=>(!$('#year').value||p[1]==$('#year').value)&&p.join(' ').toLowerCase().includes($('#q').value.trim().toLowerCase()));
  if($('#order').value==='asc')rows.reverse();
  const start=(n-1)*8, end=Math.min(start+8,rows.length), total=Math.ceil(rows.length/8);
  $('#count').textContent=rows.length?(start+1)+'–'+end+' of '+rows.length+' papers':'0 papers';
  $('#list').innerHTML=rows.slice(start,end).map(paper).join('')||'<p>No papers found. Try a different term or year.</p>';
  const btn=(i,label)=>'<button aria-label="Page '+i+'" data-n="'+i+'" '+(i===n?'aria-current="page"':i<1||i>total?'disabled':'')+'>'+label+'</button>';
  for(const bar of page.querySelectorAll('.pager')){
   bar.innerHTML=total>1?btn(n-1,'←')+Array.from({length:total},(_,k)=>btn(k+1,k+1)).join('')+btn(n+1,'→'):'';
   bar.onclick=e=>{if(e.target.dataset.n){update(+e.target.dataset.n);$('#count').focus({preventScroll:true});$('#count').scrollIntoView()}}
  }
  redraw()
 }
 $('#q').oninput=$('#year').onchange=$('#order').onchange=()=>update();update()
}
function contact(){
 page.innerHTML=`<section class="contact split"><div><small>Contact</small><h1>Get in touch</h1><p>For research collaborations, speaking invitations or professional opportunities, send me a message.</p><p>Department of Neurology<br>Inselspital, Bern University Hospital<br>Bern, Switzerland</p><a class="textlink" href="mailto:${settings.email}">${settings.email}</a></div>
<form method="post"><label>Name<input name="name" autocomplete="name" required maxlength="100"></label><label>Email<input type="email" name="email" autocomplete="email" required maxlength="150"></label><label>Subject<input name="subject" required maxlength="140"></label><label>Message<textarea name="message" required maxlength="1200"></textarea></label><p>Please do not include patient information or personal medical details.</p><button class="cta">${settings.endpoint?'Send message':'Open email draft'}</button><p role="status">${settings.endpoint?'':'Review and send the draft in your email app.'}</p></form></section>`;
 const f=$('form');if(settings.endpoint)f.action=settings.endpoint;else f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));location.href='mailto:'+settings.email+'?subject='+encodeURIComponent(v.subject)+'&body='+encodeURIComponent(v.message+'\n\n'+v.name+'\n'+v.email);f.querySelector('[role=status]').textContent='If your email app did not open, copy your message and email '+settings.email+'.'}
}
function updates(){
 const feed='https://www.linkedin.com/in/albertoaverna/recent-activity/all/';
 const postUrl=urn=>'https://www.linkedin.com/feed/update/'+urn+'/';
 const items=linkedinPosts.map(([year,title,excerpt,urn],i)=>[year,title,excerpt,0,urn]).concat(news);
 return `<section><small>Research updates</small><h1>News</h1>
 <a class="textlink" href="${feed}">All activity on LinkedIn</a>
 <div class="news-list">${items.map(([year,title,excerpt,id,urn],i)=>`<article class="entry">${art(id||i+6)}
 <div><small>${esc(year)} · LinkedIn</small><h3>${esc(title)}</h3><p>${esc(excerpt)}</p>
 <div class="profiles"><a href="${esc(postUrl(urn))}">Read on LinkedIn</a>${id?'<a href="'+link(id)+'">View paper</a>':''}</div></div></article>`).join('')}</div></section>`
}
function render(){
 let route=location.hash.slice(1)||'home';if(!['research','publications','news','contact'].includes(route))route='home';
 document.body.dataset.page=route;document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='Alberto Averna, PhD | '+(route==='home'?'Neuroengineering':route[0].toUpperCase()+route.slice(1));
 if(route==='publications')publications();else if(route==='contact')contact();else if(route==='news')page.innerHTML=updates();else page.innerHTML=route==='home'?home():research();redraw();scrollTo(0,0)
}
addEventListener('hashchange',render);render()
