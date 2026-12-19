const $=s=>document.querySelector(s), page=typeof document==='undefined'?null:$('#page'), link=id=>'https://pubmed.ncbi.nlm.nih.gov/'+id+'/',esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function art(id){
 const f=figures[id];
 if(!f)return '';
 const p=papers.find(r=>r[0]===id);
 const credit=f.source&&p?`<figcaption><a href="${esc(f.source)}">Fig. ${f.number} · ${esc(p[4].split(',')[0])} et al. (${p[1]})</a> · <a href="https://creativecommons.org/licenses/${f.license}/4.0/">CC ${f.license.toUpperCase()} 4.0</a></figcaption>`:'';
 return `<figure><button class="zoom" data-img="${id}" aria-label="Enlarge methods figure for PMID ${id}"><img loading="lazy" src="${esc(f.src)}" alt="${esc(f.alt)}"><span aria-hidden="true">⤢</span></button>${credit}</figure>`
}
if(page){
const viewer=document.createElement('dialog');
viewer.setAttribute('aria-label','Scientific figure');
document.body.append(viewer);
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('button'))viewer.close()};
page.addEventListener('click',e=>{
 const b=e.target.closest('button.zoom');if(!b)return;
 const img=b.querySelector('img');const f={src:img.src,alt:img.alt};
 viewer.innerHTML=`<button aria-label="Close figure">Close ×</button><a href="${esc(f.src)}" target="_blank" rel="noopener"><img src="${esc(f.src)}" alt="${esc(f.alt)}"></a><p>${esc(f.alt)}</p>${b.parentElement.querySelector('figcaption')?.outerHTML||''}`;
 viewer.showModal()
});
addEventListener('hashchange',()=>viewer.close());
}
function historyBlock(){
 return '<section class="history">'+Object.entries(timeline).map(([heading,items])=>`<div><h2>${esc(heading)}</h2><ol>${items.map(([year,title,place,location])=>`<li><small>${esc(year)}</small><h3>${esc(title)}</h3><p>${esc(place)}</p><p>${esc(location)}</p></li>`).join('')}</ol></div>`).join('')+'</section>'
}
const paper=([id,y,j,t,a],featured=false)=>`<article class="entry">${art(id)}<div><small>${y} &nbsp; / &nbsp; ${esc(j)}</small><h3><a href="${link(id)}">${esc(t)}</a></h3>${featured?'<p class="finding">'+esc(highlights[id])+'</p>':''}<p>${esc(a).replace(/\bAverna A\b/g,'<strong>Averna A</strong>')}</p><a href="${link(id)}">View on PubMed</a></div></article>`;
const profiles='<div class="profiles"><a href="https://orcid.org/0000-0001-9738-1281">ORCID</a><a href="https://www.scopus.com/authid/detail.uri?authorId=57219912392">Scopus</a><a href="https://pubmed.ncbi.nlm.nih.gov/?term=Averna+Alberto%5BFull+Author+Name%5D">PubMed</a><a href="https://www.researchgate.net/profile/Alberto_Averna">ResearchGate</a></div>';
function authorMetrics(){
 const url='https://www.scopus.com/authid/detail.uri?authorId=57219912392';
 if(typeof scopusStats==='undefined')return '<a class="metric-link" href="'+url+'">View citation metrics on Scopus ↗</a>';
 const {documents,citations,h,date}=scopusStats;
 const stamp=new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 return `<aside class="metrics" aria-label="Scopus author metrics"><dl>${[[documents,'Documents'],[citations,'Citations'],[h,'h-index']].map(([value,title])=>`<div><dt>${title}</dt><dd>${value.toLocaleString('en-GB')}</dd></div>`).join('')}</dl><div><a class="metric-link" href="${url}">Scopus ↗</a><time datetime="${date}">Updated ${stamp}</time></div></aside>`;
}
const home=()=>`<div class="identity">
<h1>Alberto Averna<span>, PhD</span></h1>
<div class="discipline">Neuroengineer <i></i> Neuroscientist</div>
<p class="position">Senior Postdoctoral Researcher</p>
<p class="affiliation">Bern University Hospital <span aria-hidden="true">|</span> <span>University of Bern, Switzerland</span></p></div>
<div class="cover"><img src="cover.jpg" width="1400" height="350" fetchpriority="high" alt="Brain signals, a deep brain stimulation electrode and wearable sensors tracking movement and sleep"></div>
<section class="welcome"><p>${esc(intro)}</p><div class="actions"><a class="cta" href="/research/">Explore research</a><a class="cta secondary" href="/publications/">Publications</a></div></section>
<div class="band"><section><div><img class="portrait" width="176" height="176" src="alberto-averna.jpg" alt="Alberto Averna"><small>About me</small><h2>Learning the brain’s language</h2>${profiles}</div>
<div class="prose">${bio.map(t=>'<p>'+esc(t)+'</p>').join('')}</div></section></div>
${historyBlock()}<section><div class="row"><h2>Selected publications</h2><a class="textlink" href="/publications/">Browse publications</a></div>${authorMetrics()}${papers.filter(p=>[42648906,41556550,40079832].includes(+p[0])).map(p=>paper(p,true)).join('')}</section>`;
const researchFigures={
 beta:['Amplitude and frequency modulation of subthalamic beta rhythms off and on medication.',36241667,'Averna et al. · npj Parkinson’s Disease, 2022'],
 topography:['The subthalamic nucleus mapped by frequency band. Movement Disorders, June 2023 cover.',36987385,'Averna et al. · Movement Disorders, 2023'],
 propagation:['Movement-related shifts in the location of peak activity within the subthalamic nucleus.',41556550,'Averna et al. · Brain, 2026'],
 trigger:['A neural spike triggers stimulation of the primary somatosensory cortex (S1) 10 ms later.',34165137,'Averna et al. · Cerebral Cortex, 2021']
};
function researchFigure(key){
 const [alt,id,label]=researchFigures[key];
 return `<figure><button class="zoom" data-art="${key}" aria-label="Enlarge figure: ${esc(alt)}"><img loading="lazy" src="research-art/${key}.webp" alt="${esc(alt)}"><span aria-hidden="true">⤢</span></button><figcaption><a href="${link(id)}">${esc(label)} ↗</a></figcaption></figure>`
}
function research(){
 const step=(index,topic,title,paragraphs,media)=>`<article class="entry journey"><div><small>${index} · ${topic}</small><h3>${title}</h3>${paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}</div><div class="plates">${media}</div></article>`;
 return `<section><small>Research &amp; innovation</small><h1>Towards a dialogue with the brain</h1>
 <div class="vision"><p class="lead">My research focuses on developing personalised neuromodulation therapies for people with brain disorders.</p><p>I believe that understanding how the brain communicates is the first step towards learning how to interact with it. By deciphering the patterns of brain activity that encode physiological and pathological states, we can develop neurotechnologies that adapt to the changing needs of each individual.</p></div>
 <h2 class="theme">Neurophysiological biomarkers</h2>
 ${step('01','Frequency &amp; amplitude','Decoding the brain’s language',[
 'The brain speaks many languages. Its electrical activity is composed of rhythms at different frequencies, each contributing to the way information is encoded and exchanged across the nervous system.',
 'These rhythms reflect fundamental physiological processes, from movement to sleep. In neurological disorders, alterations in these patterns can also provide insights into the mechanisms underlying clinical symptoms.',
 'In Parkinson’s disease, for example, abnormal activity in the beta frequency band is associated with two cardinal motor symptoms, slowness of movement and rigidity. My research explores how changes in the amplitude and frequency of these rhythms can reveal a person’s clinical state and response to treatment.'
 ],researchFigure('beta'))}
 ${step('02','Space &amp; dynamics','The spatial organisation of brain rhythms',[
 'Understanding the brain’s language also means understanding where it is spoken.',
 'Different brain rhythms have preferred anatomical locations, reflecting the functional organisation of the brain. Even within small structures deep in the brain, distinct frequencies can be mapped to different regions.',
 'Interestingly, this organisation is dynamic. As we move, the locations where certain rhythms are strongest shift across anatomical regions. This spatial reorganisation may allow the brain to flexibly recruit neural resources and adapt to the demands of ongoing behaviour.',
 'My research investigates how these dynamics are altered in neurological disorders and how they can inform more precise and personalised stimulation therapies.'
 ],'<div class="spatial-pair">'+researchFigure('topography')+researchFigure('propagation')+'</div>')}
 ${step('03','Time &amp; context','From the clinic to everyday life',[
 'Brain activity continuously evolves throughout the day, shaped by what we do, how we feel and the treatments we receive.',
 'Advances in implantable neurotechnologies now allow us to record brain activity over weeks and months, while people go about their daily lives.',
 'By combining these recordings with wearable sensors and clinical information, I investigate how medication, different stimulation strategies, physical activity and physiological states such as sleep shape brain activity over time.',
 'Understanding these interactions is essential to identify biomarkers that remain meaningful in everyday life and can guide treatment beyond the clinical setting.'
 ],art(42648906)+'<div class="profiles"><a href="'+link(42648906)+'">Sleep architecture ↗</a><a href="'+link(40079832)+'">Medication cycles ↗</a></div>')}
 <h2 class="theme">Closed-loop technologies</h2>
 ${step('04','Feedback &amp; stimulation','Using brain activity to guide stimulation',[
 'Closed-loop systems use feedback from the brain to adjust stimulation as a person’s needs change.',
 'My work connects experimental studies of how the brain responds to stimulation with the development of adaptive deep brain stimulation.',
 'The challenge is to decide which signals to follow, when to intervene and how much stimulation to deliver.'
 ],researchFigure('trigger'))}</section>`
}
function expertise(){
 const skills=[
 ['Electrophysiology','I record single neurons and populations of neurons, combining local field potentials with EEG, muscle activity and movement measurements.','M2 20h9l5-11 6 23 5-17 4 5h15'],
 ['Signal processing','I develop algorithms in MATLAB and R to separate neural rhythms from noise and measure how their amplitude, frequency and timing change.','M2 21Q7 1 12 21T22 21T32 21T42 21'],
 ['Computational neuroscience','I use statistical modelling and machine learning to identify behavioural states and test whether neural signals predict changes in symptoms.','M6 9L24 32 42 9 6 9M24 32V9M6 9V32H42V9'],
 ['Neurotechnology','I design closed-loop stimulation experiments and work with sensing-enabled implants to investigate which neural signals can guide deep brain stimulation.','M9 10A16 16 0 1 0 35 8L29 4M29 4L30 15M16 21H22L26 15L30 22H35'],
 ['Digital health','I align wearable sensor data, diaries and long-term brain recordings to track movement, sleep and medication cycles outside the clinic.','M17 9V2H31V9M17 31V38H31V31M12 9H36V31H12ZM17 21H21L24 15L27 24L31 20'],
 ['Clinical research','I work with neurologists, neurosurgeons and engineers to design clinical studies, coordinate data collection and relate brain recordings to treatment outcomes.','M17 4H31V13H41V27H31V36H17V27H7V13H17Z']
 ];
 return `<section><small>Expertise</small><h1>From neural recordings to clinical studies</h1><div class="skills">${skills.map(([title,body,line])=>`<article><svg aria-hidden="true" viewBox="0 0 48 40"><path d="${line}"/></svg><h2>${title}</h2><p>${body}</p></article>`).join('')}</div></section>
 <section class="resource"><small>Open tools</small><h2>Work in progress</h2></section>`
}
const pubPath=n=>n===1?'/publications/':'/publications/page/'+n+'/';
function publicationMarkup(n){
 const start=(n-1)*8, end=Math.min(start+8,papers.length);
 const pages=Array.from({length:Math.ceil(papers.length/8)},(_,i)=>'<a href="'+pubPath(i+1)+'" '+(i+1===n?'aria-current="page"':'')+'>'+(i+1)+'</a>').join(' ');
 return `<section><small>Research archive</small><h1>Publications</h1>${typeof scopusStats==='undefined'?profiles.replace('>Scopus</a>','>Scopus metrics ↗</a>'):profiles+authorMetrics()}<div class="tools"><input id="q" type="search" aria-label="Search papers" placeholder="Search by title, author, journal or PMID"><select id="year" aria-label="Publication year"><option value="">All years</option>${[...new Set(papers.map(p=>p[1]))].sort((a,b)=>b-a).map(y=>'<option>'+y+'</option>').join('')}</select><select id="order" aria-label="Sort by date"><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></div><div id="count" tabindex="-1" aria-live="polite">${start+1}–${end} of ${papers.length} papers</div><div class="pager">${pages}</div><div id="list">${papers.slice(start,end).map(r=>paper(r)).join('')}</div><div class="pager">${pages}</div></section>`;
}
function publications(initial=1){
 page.innerHTML=publicationMarkup(initial);
 function update(n=1){
  const rows=papers.filter(p=>(!$('#year').value||p[1]==$('#year').value)&&p.join(' ').toLowerCase().includes($('#q').value.trim().toLowerCase()));
  if($('#order').value==='asc')rows.reverse();
  const start=(n-1)*8, end=Math.min(start+8,rows.length), total=Math.ceil(rows.length/8);
  $('#count').textContent=rows.length?(start+1)+'–'+end+' of '+rows.length+' papers':'0 papers';
  $('#list').innerHTML=rows.slice(start,end).map(p=>paper(p)).join('')||'<p>No papers found. Try a different term or year.</p>';
  const filtered=$('#q').value||$('#year').value||$('#order').value==='asc';
  const btn=(i,label)=>!filtered&&i>0&&i<=total?'<a aria-label="Page '+i+'" href="'+pubPath(i)+'" '+(i===n?'aria-current="page"':'')+'>'+label+'</a>':'<button aria-label="Page '+i+'" data-n="'+i+'" '+(i===n?'aria-current="page"':i<1||i>total?'disabled':'')+'>'+label+'</button>';
  for(const bar of page.querySelectorAll('.pager')){
   bar.innerHTML=total>1?btn(n-1,'←')+Array.from({length:total},(_,k)=>btn(k+1,k+1)).join('')+btn(n+1,'→'):'';
   bar.onclick=e=>{if(e.target.dataset.n){update(+e.target.dataset.n);$('#count').focus({preventScroll:true});$('#count').scrollIntoView()}}
  }
  
 }
 $('#q').oninput=$('#year').onchange=$('#order').onchange=()=>update();update(initial)
}
function contactMarkup(){
 return `<section class="contact split"><div><small>Contact</small><h1>Get in touch</h1><p>For research collaborations, speaking invitations or professional opportunities, send me a message.</p><p>Department of Neurology<br>Inselspital, Bern University Hospital<br>Bern, Switzerland</p><a class="textlink" href="mailto:${settings.email}">${settings.email}</a></div>
<form method="post"><label>Name<input name="name" autocomplete="name" required maxlength="100"></label><label>Email<input type="email" name="email" autocomplete="email" required maxlength="150"></label><label>Subject<input name="subject" required maxlength="140"></label><label>Message<textarea name="message" required maxlength="1200"></textarea></label><p>Please do not include patient information or personal medical details.</p><button class="cta">${settings.endpoint?'Send message':'Open email draft'}</button><p role="status">${settings.endpoint?'':'Review and send the draft in your email app.'}</p></form></section>`;
}
function contact(){
 page.innerHTML=contactMarkup();
 const f=$('form');if(settings.endpoint)f.action=settings.endpoint;else f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));location.href='mailto:'+settings.email+'?subject='+encodeURIComponent(v.subject)+'&body='+encodeURIComponent(v.message+'\n\n'+v.name+'\n'+v.email);f.querySelector('[role=status]').textContent='If your email app did not open, copy your message and email '+settings.email+'.'}
}
function updates(){
 const feed='https://www.linkedin.com/in/albertoaverna/recent-activity/all/';
 const items=linkedinPosts.map(([year,title,excerpt,urn])=>[year,title,excerpt,0,urn]).concat(news);
 return `<section><small>Research updates</small><div class="row"><h1>News</h1>
 <a class="textlink" href="${feed}">All activity on LinkedIn ↗</a></div>
 <div class="news-list">${items.map(([year,title,excerpt,id,urn])=>{
 const [photo,desc,credit]=postImages[urn]||[];
 const url='https://www.linkedin.com/feed/update/'+urn+'/';
 return `<article class="post">
 <header class="post-top"><span class="in" aria-hidden="true">in</span><span>${esc(credit||'Alberto Averna')}</span><time>${esc(year)}</time></header>
 ${photo?`<a href="${esc(url)}" class="post-media"><img referrerpolicy="no-referrer" src="${esc(photo)}" alt="${esc(desc)}"></a>`:''}
 <div class="post-body"><h2>${esc(title)}</h2><p>${esc(excerpt)}</p></div>
 <div class="post-links"><button data-post="${esc(urn)}">Show post</button><a href="${esc(url)}">LinkedIn ↗</a>${id?'<a href="'+link(id)+'">Paper ↗</a>':''}</div>
 </article>`}).join('')}</div></section>`
}
if(page){
page.addEventListener('error',e=>{if(e.target.matches?.('.post-media img'))e.target.parentElement.remove()},true);
const postDialog=document.createElement('dialog');
postDialog.setAttribute('aria-label','LinkedIn post');
postDialog.className='post-dialog';
document.body.append(postDialog);
postDialog.onclick=e=>{if(e.target===postDialog||e.target.closest('button'))postDialog.close()};
postDialog.onclose=()=>postDialog.replaceChildren();
addEventListener('hashchange',()=>postDialog.close());
page.addEventListener('click',e=>{
 const urn=e.target.closest('[data-post]')?.dataset.post;
 if(!/^urn:li:(activity|share|ugcPost):\d+$/.test(urn))return;
 postDialog.innerHTML=`<div><a href="https://www.linkedin.com/feed/update/${urn}/" target="_blank" rel="noopener">Open on LinkedIn ↗</a><button aria-label="Close post">Close ×</button></div><iframe title="Original LinkedIn post" src="https://www.linkedin.com/embed/feed/update/${urn}" allowfullscreen></iframe>`;
 postDialog.showModal()
});
}
if(page){
 const legacy=()=>{const old=location.hash.slice(1);if(['home','research','expertise','publications','news','contact'].includes(old))location.replace(old==='home'?'/':'/'+old+'/')};
 addEventListener('hashchange',legacy);
 legacy();
 const route=document.body.dataset.page;
 if(route==='publications')publications(Number(document.body.dataset.number)||1);
 if(route==='contact')contact();
 if(!route)page.innerHTML=home();
 for(const img of document.querySelectorAll('.post-media img'))if(img.complete&&!img.naturalWidth)img.parentElement.remove();
}
