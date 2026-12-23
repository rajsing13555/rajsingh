
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icon=id=>`<svg aria-hidden="true" class="icon"><use href="#${id}"/></svg>`;
const link=(url,text,ico='github')=>`<a class="text-link" href="${url}" target="_blank" rel="noopener noreferrer">${icon(ico)}${text}</a>`;
const make=(tag,cls,html)=>{let el=document.createElement(tag);el.className=cls;el.innerHTML=html;return el};
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
$('#networks').append($('.social').cloneNode(true));
$$('a[href^=https]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
const bar=$('#topbar'),menu=$('.menu');
function toggleMenu(open){
  bar.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
menu.onclick=()=>toggleMenu(!bar.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggleMenu(false)});
bar.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMenu(false);menu.focus()}});
bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget)) toggleMenu(false)});
const sections=$$('main>section,footer'), anchors=$$('nav a');
let frame=false;
const scene=$('.scene');
function markScroll(){
  frame=false;
  const y=window.scrollY;
  bar.classList.toggle('solid',y>48);
  const here=sections.filter(s=>s.getBoundingClientRect().top<=Math.min(220,innerHeight*.34)).pop()||sections[0];
  anchors.forEach(a=>{if(a.hash==='#'+here.id) a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  if(y<innerHeight+200)scene.style.setProperty('--parallax',reduced.matches?'0px':`${Math.max(0,y)*(innerWidth>735?.13:0)}px`);
}
function schedule(){if(!frame){frame=true;requestAnimationFrame(markScroll)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
const dialog=$('#modal'),detail=$('#detail');
function openModal(content,kind=''){
  dialog.className=kind;
  detail.innerHTML=content;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  document.body.classList.add('locked');
}
$('.dismiss').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.classList.remove('locked');detail.replaceChildren()});

// The projects and landmarks share IDs across the opening scene, illustrated ranges and list.
const work=[...highlights,...projectList];
const ranges=[
 {title:'Analytics',peaks:[
  [2,'Kamet','BI dashboard',9.1,28.1],
  [7,'Trishul','Retail sales',29.1,28.7],
  [0,'Nanda Devi','Decision Lab',52.1,21.6],
  [3,'Hardeol','Customer churn',71.5,28.8],
  [12,'Dunagiri','Financial analysis',93,31.1]
 ]},
 {title:'AI & ML',peaks:[
  [4,'Deo Tibba','RC Transfer Shield',8.7,29.2],
  [1,'Indrasan','Supply chain',32.6,29.1],
  [6,'Hanuman Tibba','OrbitDesk',51.2,21.9],
  [9,'Mukar Beh','VidyaLocal',72.7,30.7],
  [11,'Kinnaur Kailash','Operations agent',93.7,30.2]
 ]},
 {title:'Product & business',peaks:[
  [5,'Chaukhamba','GharConnect',10,17.4],
  [8,'Kedarnath','Checkout redesign',35.8,27.3],
  [10,'Shivling','Used car pricing',63.1,24.3],
  [13,'Neelkanth','Tech consulting',91.4,24.9]
 ]}
];
const contributions=[
 'I can help a team compare plans before committing time or money. Try changing the inputs below to see how sensitive each decision is.',
 'I can compare a demand forecast with a simple baseline, track where the forecast misses and turn those misses into a weekly stock review.',
 'I can build a weekly view of revenue by customer segment and flag when a business depends too heavily on a few accounts.',
 'I can identify when new customers stop buying and design a small test to see whether a reminder changes their second-order rate.',
 'I can develop a review queue that puts likely delays first and check the cost of missed cases against extra staff time.',
 'I can translate traveller concerns into product requirements, then test whether verified hosts earn more bookings without making sign-up harder.',
 'I can prototype a documentation assistant and measure how often it finds the right answer, asks for clarification or needs a specialist.',
 'I can build a sales report that separates growth in orders from growth in profit and shows which categories account for the difference.',
 'I can instrument a checkout funnel, isolate the step losing the most buyers and design an experiment to test a shorter flow.',
 'I can map out a bilingual, offline learning tool and test speech recognition and answer quality on real classroom examples.',
 'I can compare listing prices, discounts and days to sell across markets to help a pricing team spot slow-moving inventory.',
 'I can automate repetitive inventory lookups, reports and draft replies while keeping a person in control of purchases and outgoing messages.',
 'I can identify which assumptions drive a forecast, compare scenarios and explain the range of possible outcomes in a planning meeting.',
 'I can compare product investments on expected impact, effort and risk, then explain which priorities would change with a smaller budget.'
];
ranges.forEach((r,i)=>r.peaks.forEach(([id,name,short])=>Object.assign(work[id],{peak:name,short,range:i,value:contributions[id]})));
function pin(id,x,y,hero=false){
 const p=work[id], b=make('button',hero?'summit':'summit atlas-pin',`<span class="marker"></span><span class="peak-label"><strong>${p.peak}</strong><span>${p.short}</span></span>`);
 b.setAttribute('aria-label',`${p.peak} · Open ${p.title}`);
 b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');
 b.style.setProperty('--beat',(-x/17).toFixed(2)+'s');
 b.onclick=()=>openProject(p);
 return b;
}
[[2,52.1,40.8],[0,70.62,26.85],[1,88.45,37.55]].forEach(pt=>$('#featured').append(pin(...pt,true)));
group('#routes',ranges.map(r=>r.title),(name,i)=>{
 const el=$('#atlas'), range=ranges[i];
 const stage=make('div','stage',`<img alt="" src="assets/ranges.webp" style="top:${-100*i}%">`);
 stage.setAttribute('aria-label',name);
 const coords=range.peaks.map(p=>p.slice(3));
 const d=coords.map(([x,y],j)=>{
   if(!j)return `M${x} ${y}`;
   const [a,b]=coords[j-1],m=(x+a)/2;
   return `Q${a+3} ${b+4} ${m-2} ${b+14} T${m+4} ${y+10} L${x} ${y}`;
 }).join(' ');
 stage.insertAdjacentHTML('beforeend',`<svg class="trek" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${d}"/></svg>`);
 range.peaks.forEach(([id,,,x,y])=>stage.append(pin(id,x,y)));
 el.replaceChildren(stage);
 el.scrollLeft=0;
});
$$('[data-project]').forEach(b=>b.onclick=()=>openProject(work[Number(b.dataset.project)]));
function openProject(p){
 if(p.art==='lab'){openLab();return}
 openModal(`<div class="eyebrow">${p.peak} · ${p.type}</div><h2 id="modal-title">${p.title}</h2><div class="modal-meta">${p.meta||p.tools}</div><p class="modal-copy">${p.summary}</p><div class="contribution"><h3>How I can help your team</h3><p class="modal-copy">${p.value}</p></div>${(p.sections||[]).map(([title,text])=>`<h3>${title}</h3><p class="modal-copy">${text}</p>`).join('')}<div class="controls">${link(p.url,p.link||'View on GitHub',p.url.endsWith('pdf')?'download':'github')}${p.other?link(p.other,'Extended version'):''}</div>`);
}
const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:3});
function openLab(){
  openModal(`<div class="eyebrow">Nanda Devi · 16 interactive studies</div><h2 id="modal-title">Decision Lab</h2>
  <label class="select-wrap">Choose a study<select id="study">${studies.map((x,i)=>`<option value="${i}">${x.title}</option>`).join('')}</select></label><div id="study-view"></div><div class="contribution"><h3>How I can help your team</h3><p class="modal-copy">I can help your team weigh costs, capacity and service levels. Together we can test assumptions on your data before choosing a plan.</p></div>`,'study-dialog');
  $('#study').onchange=e=>renderStudy(studies[Number(e.target.value)]);
  renderStudy(studies[0])
}
function renderStudy(s){
  let selected=0,level=s.default;
  const value=(n,k)=>s.metrics[k].includes('₹')?'₹'+fmt(n):fmt(n)+(s.metrics[k].includes('(%)')?'%':'');
  const pos=i=>fmt(s.levels[i])+s.unit;
  $('#study-view').innerHTML=`<p class="question">${s.question}</p>
    <div class="chart-header"><label for="vary">${s.axis}</label><output id="readout" for="vary"></output></div>
    <input type="range" min="0" max="${s.levels.length-1}" value="${s.default}" id="vary">
    <div class="metrics">${s.metrics.map((t,i)=>`<button data-i="${i}">${t}<strong></strong></button>`).join('')}</div>
    <div id="chart"></div><p class="hint">Move the slider to compare scenarios. Select a metric to change the chart.</p>
    <h3>Key finding</h3><p class="study-text">${s.finding}</p>
    <details class="method"><summary>Method and limits</summary><p class="study-text">${s.method}</p><p class="study-text">${s.how}</p><p class="study-text">${s.limit}</p></details>
    <div class="controls">${link(lab+'/projects/'+s.slug+'/','Source on GitHub')}<button class="text-link" id="csv">${icon('download')}Download CSV</button></div>
    <p class="hint">Portfolio study using ${s.slug==='policy'?'a curated question benchmark':s.slug==='vision'?'the scikit-learn digits dataset':'simulated inputs'}.</p>`;
  const buttons=$$('.metrics button');
  const paint=()=>{
    const nums=s.values.map(row=>row[selected]),lo=Math.min(...nums),hi=Math.max(...nums);
    const x=i=>20+i/(nums.length-1)*580;
    const y=i=>hi===lo?70:122-(nums[i]-lo)/(hi-lo)*102;
    const pts=nums.map((n,i)=>x(i)+','+y(i)).join(' ');
    $('#readout').textContent=pos(level);$('#vary').setAttribute('aria-valuetext',pos(level));
    buttons.forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===selected));el.querySelector('strong').textContent=value(s.values[level][i],i)});
    $('#chart').innerHTML=`<svg viewBox="0 0 620 144" role="img" aria-label="${s.metrics[selected]} at ${pos(level)} is ${value(nums[level],selected)}">
    <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff7a36" stop-opacity=".31"/><stop offset="1" stop-color="#ff7a36" stop-opacity="0"/></linearGradient></defs>
    <path d="M20 20h580M20 71h580M20 122h580" stroke="#fff2" stroke-dasharray="5 6"/>
    <polygon fill="url(#area)" points="20,138 ${pts} 600,138"/>
    <polyline points="${pts}" fill="none" stroke="#ff864a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${x(level)} 15V137" stroke="#fffc" stroke-dasharray="3 4"/>
    ${nums.map((n,i)=>`<circle cx="${x(i)}" cy="${y(i)}" r="${i===level?7:3.5}" fill="${i===level?'white':'#ff864a'}"><title>${pos(i)} · ${value(n,selected)}</title></circle>`).join('')}</svg>
    <div class="axis-label"><span>${pos(0)}</span><span>${pos(nums.length-1)}</span></div>`;
  };
  buttons.forEach((el,i)=>el.onclick=()=>{selected=i;paint()});
  $('#vary').oninput=e=>{level=Number(e.target.value);paint()};
  $('#csv').onclick=()=>{
    const csv=[[s.axis+' ('+s.unit.trim()+')',...s.metrics],...s.values.map((row,i)=>[s.levels[i],...row])].map(row=>row.join(',')).join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download=s.slug+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)
  };
  paint();
}
function group(selector,options,callback){
  const el=$(selector);
  const buttons=options.map((name,i)=>{const btn=make('button','',name);
    btn.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));callback(name,i)};
    el.append(btn);return btn});
  buttons[0].click();
}

$('#more-count').textContent=work.length;
group('#filters',['All',...ranges.map(r=>r.title)],(name,k)=>{
  const list=$('#more-list');list.replaceChildren();
  work.filter(p=>k===0||p.range===k-1).forEach(p=>{
    const btn=make('button','row-btn',`<strong>${p.title}<small>${p.peak}</small></strong><span class="tools">${p.tools}</span>${icon('plus')}`);
    btn.onclick=()=>openProject(p);list.append(btn);
  });
});
group('#timeline-tabs',Object.keys(timeline),name=>{
  $('#timeline').innerHTML=timeline[name].map(([time,title,where,description])=>`<section class="trow">${time?`<small>${time}</small>`:''}<h3>${title}</h3><h4>${where}</h4><p>${description}</p></section>`).join('');
});
let expanded=false,kind=0;
function fillRecords(){
  const query=$('#search').value.trim().toLowerCase();
  const items=(query?[...records,...recognitions]:kind?recognitions:records).filter(r=>r.join(' ').toLowerCase().includes(query));
  const max=expanded||query?items.length:6;
  $('#records').innerHTML=items.slice(0,max).map(([name,issuer,note])=>`<article class="record"><h3>${name}</h3><p>${issuer}</p>${note?`<small>${note}</small>`:''}</article>`).join('')||'<p>No matches. Try a course title or an issuer.</p>';
  $('#expand').hidden=items.length<=6||!!query;
  $('#expand').textContent=expanded?'Show less':`Show all ${items.length} ${kind?'entries':'credentials'}`;
  $$('#credential-tabs button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(!query&&kind===i)))
}
group('#credential-tabs',['Certificates & training','Recognition & events'],(name,i)=>{kind=i;expanded=false;$('#search').value='';fillRecords()});
$('#search').oninput=()=>{expanded=false;fillRecords()};
$('#expand').onclick=()=>{expanded=!expanded;fillRecords();if(!expanded)$('#credentials').scrollIntoView()};
const audio=$('#audio'),dock=$('#dock');
let active=0;
const easeTime=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function showStatus(text){const el=$('#status');el.innerText=text;el.classList.add('show');clearTimeout(showStatus.timer);showStatus.timer=setTimeout(()=>el.classList.remove('show'),4200)}
function musicState(){
  const playing=!audio.paused;
  const title=songs[active].title;
  dock.classList.toggle('is-playing',playing);
  $('.dock-track strong').textContent=title;$('.dock-track img').src='assets/'+songs[active].id+'.jpg';
  $('#dock .play').innerHTML=icon(playing?'pause':'play');
  $('#dock .play').setAttribute('aria-label',(playing?'Pause ':'Play ')+title);
  $$('.album button.cover').forEach((b,i)=>{
    const current=i===active&&playing;b.closest('.album').classList.toggle('playing',current);
    b.setAttribute('aria-label',(current?'Pause ':'Play ')+songs[i].title);
    b.querySelector('.play').innerHTML=icon(current?'pause':'play');
    b.closest('.album').querySelector('.track-seek').hidden=i!==active||!audio.src;
  });
}
async function toggleSong(i){
  if(active===i&&!audio.paused){audio.pause();return}
  if(!audio.src||active!==i||audio.error){
    audio.pause();active=i;audio.src='assets/'+songs[i].id+'.mp3';dock.style.setProperty('--prog','0%');
  }
  try{await audio.play()}catch(e){if(e.name!=='AbortError')showStatus('Audio could not play. You can still listen on Instagram.')}
  musicState()
}
songs.forEach((s,i)=>{
  const reel='https://www.instagram.com/reel/'+s.reel+'/';
  const art=`<img loading="lazy" src="assets/${s.id}.jpg" alt=""><span class="duration">${s.time}</span>`;
  const cover=i<2?`<button class="cover" aria-label="Play ${s.title}">${art}<span class="play">${icon('play')}</span></button>`:`<a class="cover" href="${reel}" target="_blank" rel="noopener noreferrer" aria-label="Listen to ${s.title} on Instagram">${art}<span class="launch">${icon('instagram')}</span></a>`;
  const album=make('article','album reveal',`${cover}<div class="meta">${s.tag}</div><h3><a href="${reel}" aria-label="${s.title} on Instagram" target="_blank" rel="noopener noreferrer">${s.title}</a></h3>${i<2?`<div class="track-seek" hidden><small>0:00</small><input type="range" min="0" max="1000" value="0" aria-label="Seek through ${s.title}"></div>`:''}<p>${s.story}</p>${link(reel,i<2?'Watch Reel':'Listen on Instagram','instagram')}`);
  $('#albums').append(album);
  album.style.setProperty('--delay',i*.07+'s');
  if(i<2){
    album.querySelector('button').onclick=()=>toggleSong(i);
    album.querySelector('input').oninput=e=>{if(i===active&&Number.isFinite(audio.duration)) audio.currentTime=Number(e.target.value)*audio.duration/1000}
  }
});
$$('.album a').forEach(a=>a.onclick=()=>audio.pause());
$('.wave').innerHTML=[7,13,21,12,18,27,17,8,19,23,13,18,10,5].map((n,i)=>`<i style="height:${n}px;animation-duration:${.43+i%6*.046}s"></i>`).join('');
$('#dock .play').onclick=()=>toggleSong(active);
audio.onplay=audio.onpause=musicState;
audio.ontimeupdate=()=>{
  const ratio=audio.duration?audio.currentTime/audio.duration:0;
  dock.style.setProperty('--prog',ratio*100+'%');
  const seek=$$('.track-seek')[active];seek.querySelector('input').value=ratio*1000;
  seek.querySelector('small').textContent=easeTime(audio.currentTime)
};
audio.onended=()=>{audio.currentTime=0;musicState()};
let photoID=0;
function openPhoto(i){
  photoID=(i+gallery.length)%gallery.length;
  const [file,title,subtitle,alt]=gallery[photoID];
  if(file==='hills')audio.pause();
  openModal(`<div class="media-frame">${file==='hills'?'<video playsinline controls autoplay poster="assets/hills.webp" src="assets/hills.mp4" aria-label="A walk in the hills"></video>':`<img alt="${alt}" src="assets/${file}.webp">`}</div><div class="caption"><div><h3 id="modal-title">${title}</h3><span>${subtitle}</span></div><div class="media-controls"><button id="previous">Previous</button><button id="next">Next</button></div></div>`,'media-dialog');
  $('#previous').onclick=()=>{openPhoto(photoID-1);$('#previous').focus()};
  $('#next').onclick=()=>{openPhoto(photoID+1);$('#next').focus()};
}
gallery.forEach(([file,title,subtitle,alt],i)=>{
  const b=make('button','shot reveal',`<img src="assets/${file}.webp" alt="${alt}" loading="lazy">${file==='hills'?`<span class="play">${icon('play')}</span>`:''}<span class="gallery-meta">${title}${icon('plus')}</span>`);
  b.setAttribute('aria-label',(file==='hills'?'Play video · ':'Enlarge photo · ')+title);
  b.onclick=()=>openPhoto(i);$('#gallery').append(b);
});
dialog.addEventListener('keydown',e=>{
 if(!dialog.classList.contains('media-dialog')||e.target.matches('video'))return;
 if(e.key==='ArrowRight')openPhoto(photoID+1);
 if(e.key==='ArrowLeft')openPhoto(photoID-1)
});
$('#copy').onclick=async()=>{
  const email=$('.email-line a').innerText;
  try{await navigator.clipboard.writeText(email);$('#copy-state').textContent='Email copied.'}
  catch{const r=document.createRange();r.selectNodeContents($('.email-line a'));const selection=getSelection();selection.removeAllRanges();selection.addRange(r);$('#copy-state').textContent='Email selected. Use your device’s copy command.'}
  setTimeout(()=>$('#copy-state').textContent='',4200);
};
if('IntersectionObserver' in window&&!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('shown');observer.unobserve(entry.target)}}),{rootMargin:'0px 0px 30px 0px'});
 $$('.reveal').forEach(el=>{el.classList.add('ready');observer.observe(el)});
}
markScroll();addEventListener('load',markScroll);


