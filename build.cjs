// Render the same templates used by the browser, with all articles reachable via links.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dist=path.join(__dirname,'dist'), base='https://albertoaverna.github.io';
const read=file=>fs.readFileSync(path.join(dist,file),'utf8');
const template=process.stdin.isTTY?'':fs.readFileSync(0,'utf8');
const shell=template||read('index.html');
if(!shell.includes('<!-- metadata -->'))throw Error('Use a fresh checkout to build the HTML pages');
const code=['profile.js','publications.js','data.js','app.js'].map(read).join(';\n');
const {home,research,expertise,updates,contactMarkup,publicationMarkup,pubPath,papers,esc}=vm.runInNewContext(code+'\n;({home,research,expertise,updates,contactMarkup,publicationMarkup,pubPath,papers,esc})',{});
const person={'@type':'Person','@id':base+'/#alberto-averna',name:'Alberto Averna',honorificSuffix:'PhD',url:base+'/',image:base+'/alberto-averna.jpg',jobTitle:'Senior Postdoctoral Researcher',worksFor:{'@type':'Hospital',name:'Inselspital, Bern University Hospital'},knowsAbout:['Neuroengineering','Adaptive deep brain stimulation','Electrophysiology','Neural signal processing','Movement disorders'],sameAs:['https://orcid.org/0000-0001-9738-1281','https://www.linkedin.com/in/albertoaverna/','https://www.scopus.com/authid/detail.uri?authorId=57219912392','https://www.researchgate.net/profile/Alberto_Averna','https://github.com/albertoaverna']};
const urls=[];
function write(route,title,desc,body,n=1){
 const slug=route==='home'?'/':route==='publications'?pubPath(n):'/'+route+'/';
 const url=base+slug;
 urls.push(url);
 const data={'@context':'https://schema.org','@type':route==='home'?'ProfilePage':route==='contact'?'ContactPage':route==='publications'?'CollectionPage':'WebPage',name:title,description:desc,url,inLanguage:'en',...(route==='home'?{mainEntity:person}:{about:{'@id':person['@id'],name:person.name,'@type':'Person'}})};
 const meta=`<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="${route==='home'?'profile':'website'}">
<meta property="og:image" content="${base}/cover.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>`;
 let html=shell.replace('<!-- metadata -->',()=>meta).replace('<body>',`<body data-page="${route}" data-number="${n}">`).replace('<main id="page"></main>',()=>'<main id="page">'+body+'</main>');
 const nav=route==='home'?'/':'/'+route+'/';
 html=html.replace(/<nav>.*?<\/nav>/,s=>s.replace('href="'+nav+'"','href="'+nav+'" aria-current="page"'));
 if(route!=='home')html=html.replace('<link rel="preload" as="image" href="cover.jpg">','');
 const folder=path.join(dist,slug);
 fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'index.html'),html);
}
write('home','Alberto Averna, PhD | Neuroengineering & Neuromodulation','Alberto Averna is a neuroengineer and neuroscientist at Bern University Hospital studying neural biomarkers and adaptive deep brain stimulation for movement disorders.',home());
write('research','Research in Neuromodulation and Adaptive DBS | Alberto Averna','Explore Alberto Averna’s research on brain rhythms, biomarkers of treatment response, home monitoring and closed-loop stimulation for brain disorders.',research());
write('expertise','Neural Signal Processing and Neurotechnology | Alberto Averna','Alberto Averna’s expertise spans electrophysiology, biomedical signal processing, machine learning, digital health and clinical research.',expertise());
write('news','Research News and Awards | Alberto Averna','Research updates, awards and new studies by Alberto Averna on Parkinson’s disease, movement, sleep and deep brain stimulation.',updates());
write('contact','Contact Alberto Averna | Bern University Hospital','Contact Alberto Averna at the Department of Neurology, Inselspital, Bern University Hospital, for research collaborations and speaking invitations.',contactMarkup());
for(let n=1;n<=Math.ceil(papers.length/8);n++){
 const years=[...new Set(papers.slice(8*(n-1),8*n).map(p=>p[1]))];
 write('publications','Publications'+(n>1?' – Page '+n:'')+' | Alberto Averna, PhD','Browse Alberto Averna’s scientific publications from '+years.join(', ')+', with links to PubMed and original methods figures where available.',publicationMarkup(n),n);
}
fs.writeFileSync(path.join(dist,'robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n');
fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Generated',urls.length,'pages');
