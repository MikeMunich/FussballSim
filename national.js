'use strict';
const roster={UEFA:'ES:Spanien:98,FR:Frankreich:96,GB-ENG:England:94,PT:Portugal:92,DE:Deutschland:91,NL:Niederlande:89,IT:Italien:87,BE:Belgien:86,HR:Kroatien:85,CH:Schweiz:83,NO:Norwegen:82,AT:Österreich:82,DK:Dänemark:82,SE:Schweden:79,PL:Polen:78,UA:Ukraine:78,TR:Türkei:80,GR:Griechenland:76,CZ:Tschechien:76,RS:Serbien:77,HU:Ungarn:76,RO:Rumänien:74,SK:Slowakei:73,SI:Slowenien:73,GB-SCT:Schottland:75,GB-WLS:Wales:73,IE:Irland:72,IS:Island:68,FI:Finnland:68,AL:Albanien:70,GE:Georgien:71,BA:Bosnien:69,ME:Montenegro:66,MK:Nordmazedonien:66,BG:Bulgarien:65,IL:Israel:69,LU:Luxemburg:62,EE:Estland:58,LV:Lettland:58,LT:Litauen:58,MD:Moldau:57,AM:Armenien:63,AZ:Aserbaidschan:60,KZ:Kasachstan:62,CY:Zypern:61,MT:Malta:52,AD:Andorra:45,SM:San Marino:35,LI:Liechtenstein:42,FO:Färöer:55,GI:Gibraltar:42,XK:Kosovo:68,GB-NIR:Nordirland:70,BY:Belarus:64,RU:Russland:76',CONMEBOL:'AR:Argentinien:97,BR:Brasilien:93,UY:Uruguay:86,CO:Kolumbien:85,EC:Ecuador:81,PY:Paraguay:76,CL:Chile:75,PE:Peru:74,VE:Venezuela:74,BO:Bolivien:66',CAF:'MA:Marokko:85,SN:Senegal:83,EG:Ägypten:80,NG:Nigeria:80,DZ:Algerien:79,CI:Elfenbeinküste:80,CM:Kamerun:77,TN:Tunesien:76,GH:Ghana:75,ZA:Südafrika:73,ML:Mali:74,BF:Burkina Faso:73,CD:DR Kongo:74,AO:Angola:65,BJ:Benin:62,BW:Botswana:53,BI:Burundi:51,CV:Kap Verde:70,CF:Zentralafrikanische Republik:52,TD:Tschad:42,KM:Komoren:59,CG:Kongo:59,DJ:Dschibuti:35,GQ:Äquatorialguinea:65,ER:Eritrea:35,SZ:Eswatini:48,ET:Äthiopien:55,GA:Gabun:66,GM:Gambia:60,GN:Guinea:68,GW:Guinea-Bissau:58,KE:Kenia:60,LS:Lesotho:48,LR:Liberia:53,LY:Libyen:59,MG:Madagaskar:60,MW:Malawi:54,MR:Mauretanien:58,MU:Mauritius:42,MZ:Mosambik:62,NA:Namibia:59,NE:Niger:53,RW:Ruanda:55,ST:São Tomé und Príncipe:39,SC:Seychellen:35,SL:Sierra Leone:55,SO:Somalia:35,SS:Südsudan:43,SD:Sudan:58,TZ:Tansania:60,TG:Togo:60,UG:Uganda:63,ZM:Sambia:67,ZW:Simbabwe:61',AFC:'JP:Japan:85,KR:Südkorea:82,IR:Iran:81,AU:Australien:79,SA:Saudi-Arabien:75,QA:Katar:74,UZ:Usbekistan:73,IQ:Irak:72,AE:VAE:69,JO:Jordanien:70,CN:China:65,OM:Oman:65,AF:Afghanistan:45,BH:Bahrain:66,BD:Bangladesch:40,BT:Bhutan:35,BN:Brunei:35,KH:Kambodscha:43,TW:Chinese Taipei:43,GU:Guam:35,HK:Hongkong:48,IN:Indien:55,ID:Indonesien:62,KP:Nordkorea:62,KW:Kuwait:60,KG:Kirgisistan:59,LA:Laos:35,LB:Libanon:60,MO:Macau:35,MY:Malaysia:55,MV:Malediven:40,MN:Mongolei:35,MM:Myanmar:43,NP:Nepal:40,PK:Pakistan:35,PS:Palästina:60,PH:Philippinen:50,SG:Singapur:48,LK:Sri Lanka:35,SY:Syrien:65,TJ:Tadschikistan:61,TH:Thailand:60,TL:Timor-Leste:35,TM:Turkmenistan:52,VN:Vietnam:58,YE:Jemen:45',CONCACAF:'US:USA:82,MX:Mexiko:82,CA:Kanada:79,CR:Costa Rica:73,PA:Panama:73,JM:Jamaika:70,HN:Honduras:68,SV:El Salvador:64,GT:Guatemala:65,AI:Anguilla:35,AG:Antigua und Barbuda:46,AW:Aruba:38,BS:Bahamas:35,BB:Barbados:42,BZ:Belize:40,BM:Bermuda:48,VG:Britische Jungferninseln:35,KY:Kaimaninseln:35,CU:Kuba:52,CW:Curaçao:65,DM:Dominica:35,DO:Dominikanische Republik:53,GD:Grenada:45,GY:Guyana:48,HT:Haiti:63,MS:Montserrat:39,NI:Nicaragua:51,PR:Puerto Rico:48,KN:St. Kitts und Nevis:45,LC:St. Lucia:42,VC:St. Vincent und die Grenadinen:42,SR:Suriname:59,TT:Trinidad und Tobago:62,TC:Turks- und Caicosinseln:35,VI:Amerikanische Jungferninseln:35',OFC:'NZ:Neuseeland:72,FJ:Fidschi:51,SB:Salomonen:49,NC:Neukaledonien:50,AS:Amerikanisch-Samoa:35,CK:Cookinseln:35,PG:Papua-Neuguinea:45,WS:Samoa:38,PF:Tahiti:48,TO:Tonga:35,VU:Vanuatu:46'};
function freshN(){return {version:1,year:2026,teams:Object.entries(roster).flatMap(([region,s])=>s.split(',').map(x=>{let [id,name,r]=x.split(':');return {id,name,region,r:+r,points:1000+10*+r}})),history:[],favorite:'DE',tiers:null,stage:0};}
function upgradeN(s){const ids=new Set(s.teams.map(t=>t.id));for(const t of freshN().teams)if(!ids.has(t.id)){s.teams.push(t);if(s.tiers&&t.region==='UEFA')s.tiers[3].push(t.id)}return s}
function mix(a,rng=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function match(a,b,ko=false,rng=Math.random,carry=0,adv=0){let goals=t=>{let n=0,p=1,L=Math.exp(-t);do{n++;p*=rng()}while(p>L);return n-1};let x=goals(1.35*Math.exp((a.r-b.r+adv)/65)),y=goals(1.35*Math.exp((b.r-a.r-adv)/65));let regulationX=x,regulationY=y,extra=ko&&x-y+carry===0;if(extra){x+=goals(.45*Math.exp((a.r-b.r+adv)/65));y+=goals(.45*Math.exp((b.r-a.r-adv)/65))}let winner=x-y+carry>0?a.id:x-y+carry<0?b.id:ko?(rng()<.5?a.id:b.id):null;let delta=20*((x>y?1:x<y?0:.5)-1/(1+10**((b.points-a.points)/400)));a.points+=delta;b.points-=delta;return {a:a.id,b:b.id,x,y,winner,pen:ko&&x-y+carry===0,...(extra?{extra:true,regulationX,regulationY}:{})};}
function group(teams,rng){let rows=teams.map(t=>({id:t.id,p:0,g:0,c:0})),games=[];for(let i=0;i<teams.length;i++)for(let j=i+1;j<teams.length;j++){let m=match(teams[i],teams[j],false,rng),a=rows[i],b=rows[j];a.g+=m.x;a.c+=m.y;b.g+=m.y;b.c+=m.x;a.p+=m.x>m.y?3:m.x===m.y?1:0;b.p+=m.y>m.x?3:m.x===m.y?1:0;games.push(m)}return {rows:rows.sort((a,b)=>b.p-a.p||(b.g-b.c)-(a.g-a.c)||b.g-a.g||a.id.localeCompare(b.id)),games};}
function tournament(s,name,teams,size,rng){let shuffled=mix(teams,rng),groups=[];for(let i=0;i<shuffled.length;i+=size)groups.push(group(shuffled.slice(i,i+size),rng));let best=groups.flatMap(g=>g.rows.slice(0,2)),third=groups.map(g=>g.rows[2]).sort((a,b)=>b.p-a.p||(b.g-b.c)-(a.g-a.c)||b.g-a.g||a.id.localeCompare(b.id));let target=teams.length===48?32:16;best.push(...third.slice(0,target-best.length));let ids=mix(best.map(x=>x.id),rng),rounds=[];while(ids.length>1){let games=[];for(let i=0;i<ids.length;i+=2)games.push(match(s.teams.find(t=>t.id===ids[i]),s.teams.find(t=>t.id===ids[i+1]),true,rng));rounds.push(games);ids=games.map(m=>m.winner)}return {year:s.year,name,groups,rounds,winner:ids[0]};}
function qualify(s,region,n,rng){let ts=mix(s.teams.filter(t=>t.region===region),rng),g=group(ts,rng);return {region,...g,qualified:g.rows.slice(0,n).map(x=>x.id)}}
function step(s,rng=Math.random){let y=s.year,events=[];if((y-2028)%4===0){let q=qualify(s,'UEFA',24,rng);let e=tournament(s,'Europameisterschaft',s.teams.filter(t=>q.qualified.includes(t.id)),4,rng);e.qualifiers=[q];events.push(e)}else if((y-2030)%4===0&&y>=2030){let quotas={UEFA:16,CONMEBOL:6,CAF:10,AFC:9,CONCACAF:6,OFC:1};let qs=Object.entries(quotas).map(([r,n])=>qualify(s,r,n,rng));let ids=qs.flatMap(q=>q.qualified);let e=tournament(s,'Weltmeisterschaft',s.teams.filter(t=>ids.includes(t.id)),4,rng);e.qualifiers=qs;events.push(e)}else{let eu=s.teams.filter(t=>t.region==='UEFA');if(!s.tiers){let ids=eu.sort((a,b)=>b.r-a.r).map(t=>t.id);s.tiers=[ids.slice(0,16),ids.slice(16,32),ids.slice(32,48),ids.slice(48)]}let gs=s.tiers.map(ids=>group(ids.map(id=>s.teams.find(t=>t.id===id)),rng));let old=gs.map(g=>g.rows.map(r=>r.id)),next=old.map(a=>[...a]);for(let i=0;i<3;i++){let down=old[i].at(-1),up=old[i+1][0];next[i]=next[i].map(id=>id===down?up:id);next[i+1]=next[i+1].map(id=>id===up?down:id)}s.tiers=next;events.push({year:y,name:'Nations League',groups:gs,rounds:[],winner:old[0][0]})}for(let t of s.teams)t.r=Math.max(25,Math.min(99,Math.round(t.r*.9+(t.points-1000)/10*.1+(rng()-.5)*2)));s.history.push(...events);s.year++;return events;}
if(typeof module!=='undefined')module.exports={freshN,step,upgradeN};
'use strict';
// Separate calendar state; legacy annual archives remain unchanged.
function calendarN(s){if(!s.calendar)s.calendar={queue:[],events:[],last:null};return s.calendar}
function rrN(ids,twice=false){let a=[...ids];if(a.length%2)a.push(null);let out=[];for(let r=0;r<a.length-1;r++){let g=[];for(let i=0;i<a.length/2;i++){let x=a[i],y=a[a.length-1-i];if(x&&y)g.push(r%2?[y,x]:[x,y])}out.push(g);a.splice(1,0,a.pop())}return twice?out.concat(out.map(g=>g.map(([a,b])=>[b,a]))):out}
function splitN(ids,n){let g=Array.from({length:n},()=>[]);ids.forEach((id,i)=>g[i%n].push(id));return g}
function rowsN(ids){return ids.map(id=>({id,p:0,g:0,c:0}))}
function rankN(rows){return [...rows].sort((a,b)=>b.p-a.p||(b.g-b.c)-(a.g-a.c)||b.g-a.g||a.id.localeCompare(b.id))}
const continentalFormatsN=[{name:'Copa América',region:'CONMEBOL',firstYear:2028,cycle:4,guests:6,guestRegion:'CONCACAF',groups:4,advancePerGroup:2,dates:['07-15','07-19','07-23']},{name:'Afrika-Cup',region:'CAF',firstYear:2029,cycle:2,quota:24,groups:6,dates:['01-10','01-14','01-18'],qualDates:['02-01','02-05','02-09','02-13','02-17']},{name:'Asienmeisterschaft',region:'AFC',firstYear:2027,cycle:4,quota:24,groups:6,dates:['02-22','02-26','03-02'],qualDates:['01-10','01-14','01-18','01-22','01-26']},{name:'Gold Cup',region:'CONCACAF',firstYear:2027,cycle:2,quota:16,groups:4,advancePerGroup:2,dates:['07-01','07-05','07-09'],qualDates:['04-01','04-05','04-09','04-13','04-17']},{name:'OFC Nations Cup',region:'OFC',firstYear:2028,cycle:4,quota:8,groups:2,advancePerGroup:2,dates:['05-01','05-05','05-09'],qualDates:['04-02','04-06','04-10','04-14','04-18']}];
// Host selection is persisted before qualification; one host, simplified eligibility.
function hostN(s,year,name,rng=Math.random){let key=name+':'+year;let hosts=s.hosts??={};if(!hosts[key]){let pool=s.teams.filter(t=>(name==='Weltmeisterschaft'||t.region===(continentalFormatsN.find(f=>f.name===name)?.region||'UEFA'))&&t.r>=65);if(!pool.length)pool=s.teams.filter(t=>t.region===continentalFormatsN.find(f=>f.name===name)?.region);hosts[key]=pool[Math.floor(rng()*pool.length)].id}return hosts[key]}
function venueN(e,d,p){let neutral=e.kind==='final'||((e.kind==='nl'||e.kind==='cnl')&&d.phase==='ko');let host=neutral?e.host:null;let home=neutral?(host===p.a?p.a:host===p.b?p.b:null):p.a;return {neutral,host:host||null,home,adv:home===p.a?5:home===p.b?-5:0}}
function worldQualN(event){
 return event.kind==='qual'&&/^(EM|WM)-Qualifikation · /.test(event.name);
}
function qualificationDayN(event,index){
 const label='Gruppenphase · Spieltag '+(index+1);
 if(event.qualLegs!==2)return label;
 const firstLeg=Math.max(...event.groups.map(g=>rrN(g.rows.map(r=>r.id)).length));
 return label+' · '+(index<firstLeg?'Hinrunde':'Rückrunde');
}
function completeQualCalendarN(s,calendar){
 if(calendar.qualCalendarVersion===2)return;
 const used=new Set(calendar.queue.map(d=>d.date));
 const last=calendar.last?.date||s.year+'-01-01';
 for(const [ei,event] of calendar.events.entries()){
  if(!worldQualN(event)||event.qualLegs===2||event.qualified)continue;
  const queued=calendar.queue.filter(d=>d.ei===ei&&d.phase==='group');
  if(!queued.length)continue;
  const pairKey=m=>m.a+':'+m.b;
  const existing=new Set([...event.groups.flatMap(g=>g.games),...queued.flatMap(d=>d.pairs)].map(pairKey));
  const rounds=event.groups.map(g=>rrN(g.rows.map(r=>r.id),true));
  const number=Math.max(...rounds.map(r=>r.length));
  let date=new Date([last,...queued.map(d=>d.date)].sort().at(-1)+'T00:00:00Z');
  for(let i=0;i<number;i++){
   const pairs=rounds.flatMap((rows,gi)=>(rows[i]||[]).map(([a,b])=>({a,b,gi}))).filter(p=>!existing.has(pairKey(p)));
   if(!pairs.length)continue;
   let key;
   do{date.setUTCDate(date.getUTCDate()+1);key=date.toISOString().slice(0,10)}while(used.has(key));
   if(date.getUTCFullYear()!==s.year)throw Error('Keine Termine für die offenen Qualifikationsspiele im laufenden Jahr.');
   used.add(key);
   calendar.queue.push({date:key,ei,phase:'group',pairs});
  }
  event.qualLegs=2;
 }
 calendar.queue.sort((a,b)=>a.date.localeCompare(b.date));
 calendar.qualCalendarVersion=2;
}

// UEFA draw snapshots, in official order. Russia is absent from both draws.
const nationsDraw2026N=[
 [['FR','IT','BE','TR'],['DE','NL','RS','GR'],['ES','HR','GB-ENG','CZ'],['PT','DK','NO','GB-WLS']],
 [['GB-SCT','CH','SI','MK'],['HU','UA','GE','GB-NIR'],['IL','AT','IE','XK'],['PL','BA','RO','SE']],
 [['AL','FI','BY','SM'],['ME','AM','CY','LV'],['KZ','SK','FO','MD'],['IS','BG','EE','LU']],
 [['GI','MT','AD'],['LT','AZ','LI']]
];
const euroSlots2028N={
  espfra:['ES','FR'],nedpor:['NL','PT'],noreng:['NO','GB-ENG'],belger:['BE','DE']
};
const euroGroups2028N=[
 ['+espfra','CZ','PL','FO'],['-espfra','IE','MK','AM'],
 ['+nedpor','SI','IS','BG'],['-noreng','RS','IL','EE'],
 ['+noreng','SE','RO','BY'],['+belger','GB-WLS','GE','CY'],
 ['-nedpor','GB-NIR','ME','LU','LT'],['GR','HU','UA','KZ','LI'],
 ['-belger','TR','SK','SM','AZ'],['DK','CH','GB-SCT','LV','MT'],
 ['IT','BA','AL','FI','AD'],['HR','AT','XK','MD','GI']
];
function euroDraw2028N(s,rng){
 const slots={};
 const nations=s.history.find(e=>e.name==='Nations League'&&e.year===2026);
 const quarters=nations?.rounds[nations.roundLabels?.indexOf('Viertelfinale · Rückspiel')]||[];
 for(const [key,[a,b]] of Object.entries(euroSlots2028N)){
  const existing=quarters.find(m=>(m.a===a&&m.b===b||m.a===b&&m.b===a)&&[a,b].includes(m.winner));
  if(existing){slots[key]={winner:existing.winner,via:'nations'};continue;}
  // If the simulated Nations League produced different quarter-finals, decide the
  // published draw slot separately. Clones keep team ratings and points unchanged.
  const home={...s.teams.find(t=>t.id===a)},away={...s.teams.find(t=>t.id===b)};
  const first=match(home,away,false,rng,0,5);
  const second=match(away,home,true,rng,first.y-first.x,5);
  second.aggregateX=second.x+first.y;second.aggregateY=second.y+first.x;
  slots[key]={winner:second.winner,via:'slot',first,second};
 }
 const groups=euroGroups2028N.map(ids=>ids.map(id=>{
  if(id[0]!=='+'&&id[0]!=='-')return id;
  const key=id.slice(1),winner=slots[key].winner;
  return id[0]==='+'?winner:euroSlots2028N[key].find(team=>team!==winner);
 }));
 return {groups,slots};
}

function scheduleN(s,rng=Math.random){let c=calendarN(s);if(c.queue.length){completeQualCalendarN(s,c);return;}c.qualCalendarVersion=2;let y=s.year;c.events=[];let dates=['03-21','03-25','06-05','06-09','09-05','09-09','10-10','10-14','11-14','11-18'];function add(name,sets,kind,quota,ds=dates,twice=false){let e={year:y,name,kind,quota,groups:sets.map(ids=>({rows:rowsN(ids),games:[]})),rounds:[]};let ei=c.events.push(e)-1;let rounds=sets.map(ids=>rrN(ids,twice));for(let i=0;i<Math.max(...rounds.map(r=>r.length));i++){if(!ds[i])throw Error('Kalender voll');c.queue.push({date:y+'-'+ds[i],ei,phase:'group',pairs:rounds.flatMap((r,gi)=>(r[i]||[]).map(([a,b])=>({a,b,gi})))})}return e}
let eu=s.teams.filter(t=>t.region==='UEFA').map(t=>t.id);let all=s.teams.map(t=>t.id);let final=y>=2028&&y%2===0;let qualifying=y%2===1;let wm=(y+1)%4===2;
if(qualifying){let quotas=wm?{UEFA:16,CONMEBOL:6,CAF:10,AFC:9,CONCACAF:6,OFC:1}:{UEFA:24};for(let [region,q] of Object.entries(quotas)){let host=hostN(s,y+1,wm?'Weltmeisterschaft':'Europameisterschaft',rng);let eligible=s.teams.filter(t=>t.region===region);let auto=eligible.some(t=>t.id===host);let ids=mix(eligible.filter(t=>t.id!==host).map(t=>t.id),rng);const official=!wm&&y===2027?euroDraw2028N(s,rng):null;
 let e=add((wm?'WM':'EM')+'-Qualifikation · '+region,official?.groups||splitN(ids,Math.ceil(ids.length/6)),'qual',q,dates,true);
 e.qualLegs=2;
 if(official){e.drawSource='UEFA-Auslosung zur EURO 2028';e.drawSlots=official.slots}
 else if(auto)e.autoHost=host}}else if(final){let name=y%4===0?'Europameisterschaft':'Weltmeisterschaft',n=y%4===0?24:48;let prev=s.history.filter(e=>e.year===y-1&&e.kind==='qual'&&e.name.startsWith(n===24?'EM':'WM'));let ids=prev.flatMap(e=>e.qualified||[]);if(ids.length!==n){let quotas=n===24?{UEFA:24}:{UEFA:16,CONMEBOL:6,CAF:10,AFC:9,CONCACAF:6,OFC:1};ids=Object.entries(quotas).flatMap(([r,q])=>s.teams.filter(t=>t.region===r).sort((a,b)=>b.points-a.points).slice(0,q).map(t=>t.id))}let host=s.hosts?.[name+':'+y];if(!host){host=ids[Math.floor(rng()*ids.length)];(s.hosts??={})[name+':'+y]=host}if(n===24&&y===2028&&prev.some(e=>e.drawSource)&&!ids.includes(host)){host=['GB-ENG','GB-SCT','GB-WLS','IE'].find(id=>ids.includes(id))||ids[0];(s.hosts??={})[name+':'+y]=host}if(!ids.includes(host)){let region=s.teams.find(t=>t.id===host).region;let i=ids.findLastIndex(id=>s.teams.find(t=>t.id===id).region===region);ids[i<0?ids.length-1:i]=host}let e=add(name,splitN(mix(ids,rng),n/4),'final',n,['06-12','06-17','06-22']);e.host=host;}else{if(!s.tiers){let ids=[...eu].sort((a,b)=>s.teams.find(t=>t.id===b).r-s.teams.find(t=>t.id===a).r);s.tiers=[ids.slice(0,16),ids.slice(16,32),ids.slice(32,48),ids.slice(48)]}const official=y===2026?nationsDraw2026N:null;
 if(official)s.tiers=official.map(groups=>groups.flat());
 let sets=official?official.flat():s.tiers.flatMap(ids=>splitN(mix(ids,rng),Math.ceil(ids.length/4)));
 let e=add('Nations League',sets,'nl',0,dates,true);
 e.tierGroups=official?official.map(groups=>groups.length):s.tiers.map(ids=>Math.ceil(ids.length/4));
 if(official)e.drawSource='UEFA-Auslosung Nations League 2026/27';
 e.format=2}
// Nations League also in tournament years, after the summer finals.
if(final){if(!s.tiers){let ids=[...eu].sort((a,b)=>s.teams.find(t=>t.id===b).r-s.teams.find(t=>t.id===a).r);s.tiers=[ids.slice(0,16),ids.slice(16,32),ids.slice(32,48),ids.slice(48)]}let counts=s.tiers.map(ids=>Math.ceil(ids.length/4));let e=add('Nations League',s.tiers.flatMap((ids,i)=>splitN(mix(ids,rng),counts[i])),'nl',0,dates.slice(4),true);e.tierGroups=counts;e.format=2}
for(const f of continentalFormatsN){
 const due=y>=f.firstYear&&(y-f.firstYear)%f.cycle===0;
 if(f.quota&&y+1>=f.firstYear&&(y+1-f.firstYear)%f.cycle===0){let host=hostN(s,y+1,f.name,rng),ids=mix(s.teams.filter(t=>t.region===f.region&&t.id!==host).map(t=>t.id),rng);let e=add(f.name+'-Qualifikation',splitN(ids,Math.ceil(ids.length/6)),'qual',f.quota,f.qualDates);e.region=f.region;e.autoHost=host;}
 if(!due)continue;
 let host=hostN(s,y,f.name,rng),ids;
 if(f.quota){let prev=s.history.find(e=>e.year===y-1&&e.name===f.name+'-Qualifikation');ids=prev?.qualified?.length===f.quota?[...prev.qualified]:[host,...s.teams.filter(t=>t.region===f.region&&t.id!==host).sort((a,b)=>b.points-a.points).slice(0,f.quota-1).map(t=>t.id)];}
 else {ids=s.teams.filter(t=>t.region===f.region).map(t=>t.id);ids.push(...mix(s.teams.filter(t=>t.region===f.guestRegion).map(t=>t.id),rng).slice(0,f.guests));}
 let e=add(f.name,splitN(mix(ids,rng),f.groups),'final',ids.length,f.dates);e.region=f.region;e.advancePerGroup=f.advancePerGroup;e.host=host;
}
// CONCACAF: 35 FIFA members, separate persistent tiers; simplified balanced groups.
if(y%2===0){
 let ids=s.teams.filter(t=>t.region==='CONCACAF').sort((a,b)=>b.r-a.r).map(t=>t.id);
 if(!s.concacafTiers)s.concacafTiers=[ids.slice(0,12),ids.slice(12,28),ids.slice(28)];
 let counts=[2,4,2],sets=s.concacafTiers.flatMap((t,i)=>splitN(mix(t,rng),counts[i]));
 let e=add('CONCACAF Nations League',sets,'cnl',0,['08-01','08-03','08-05','08-07','08-09','08-11','08-13','08-15','08-17','08-19'],true);e.region='CONCACAF';e.tierGroups=counts;
}
// Friendlies on a separate date, no nation plays twice on a date.
let shuffled=mix(all,rng);let ei=c.events.push({year:y,name:'Freundschaftsspiele',kind:'friendly',groups:[],rounds:[]})-1;c.queue.push({date:y+'-12-01',ei,phase:'friendly',pairs:shuffled.slice(0,-1).filter((_,i)=>i%2===0).map((a,i)=>({a,b:shuffled[i*2+1]}))});c.queue.sort((a,b)=>a.date.localeCompare(b.date));}
function nextN(s,rng=Math.random){recordStrengthN(s,s.year);scheduleN(s,rng);let c=calendarN(s),date=c.queue[0].date,day=c.queue.filter(x=>x.date===date);c.queue=c.queue.filter(x=>x.date!==date);let results=[];for(let d of day){let e=c.events[d.ei],phase=phaseLabelN(e,d),ms=d.pairs.map(p=>{let venue=venueN(e,d,p);let m=match(s.teams.find(t=>t.id===p.a),s.teams.find(t=>t.id===p.b),d.phase==='ko'||d.phase==='return',rng,p.carry||0,venue.adv);m.venue=venue;m.date=date;if(d.phase==='return'){m.aggregateX=m.x+p.firstY;m.aggregateY=m.y+p.firstX}if(d.phase==='group'){let g=e.groups[p.gi],a=g.rows.find(r=>r.id===m.a),b=g.rows.find(r=>r.id===m.b);a.g+=m.x;a.c+=m.y;b.g+=m.y;b.c+=m.x;a.p+=m.x>m.y?3:m.x===m.y?1:0;b.p+=m.y>m.x?3:m.x===m.y?1:0;m.group=groupLabelN(e,p.gi);g.games.push(m)}return m});results.push({name:e.name,phase,games:ms});if(d.phase!=='group'){e.rounds.push(ms);if(e.format===2||e.kind==='cnl')(e.roundLabels??=[]).push(phase)}if(!c.queue.some(x=>x.ei===d.ei)){if(e.kind==='final'){let ids;if(d.phase==='group'){let gs=e.groups.map(g=>rankN(g.rows));ids=gs.flatMap(g=>g.slice(0,e.advancePerGroup||2));if(!e.advancePerGroup)ids.push(...rankN(gs.map(g=>g[2])).slice(0,(e.quota===48?32:16)-ids.length));ids=mix(ids.map(r=>r.id),rng)}else ids=ms.map(m=>m.winner);if(ids.length>1){let dt=new Date(date+'T00:00:00Z');do{dt.setUTCDate(dt.getUTCDate()+4)}while(c.queue.some(x=>x.date===dt.toISOString().slice(0,10)));c.queue.push({date:dt.toISOString().slice(0,10),ei:d.ei,phase:'ko',pairs:ids.filter((_,i)=>i%2===0).map((a,i)=>({a,b:ids[2*i+1]}))})}else e.winner=ids[0]}else if(e.kind==='qual'){let gs=e.groups.map(g=>rankN(g.rows));let selected=[];for(let i=0;selected.length<e.quota-(e.autoHost?1:0);i++)selected.push(...rankN(gs.map(g=>g[i]).filter(Boolean)).slice(0,e.quota-(e.autoHost?1:0)-selected.length));e.qualified=selected.map(r=>r.id);if(e.autoHost)e.qualified.push(e.autoHost)}else if(e.kind==='cnl'){advanceCNL(s,c,e,d,ms,date,rng)}else if(e.kind==='nl'&&e.format===2){advanceNL20(s,c,e,d,ms,date,rng)}else if(e.kind==='nl'){let ids;if(d.phase==='group'){let offset=0,levels=e.tierGroups.map(n=>{let g=e.groups.slice(offset,offset+n).map(g=>rankN(g.rows));offset+=n;return g});let old=s.tiers.map(a=>[...a]);e.movements=[];for(let i=0;i<3;i++){let count=Math.min(levels[i].length,levels[i+1].length);let downs=rankN(levels[i].map(g=>g.at(-1))).slice(-count).map(r=>r.id),ups=rankN(levels[i+1].map(g=>g[0])).slice(0,count).map(r=>r.id);for(let j=0;j<count;j++){let down=downs[j],up=ups[j];s.tiers[i]=s.tiers[i].map(id=>id===down?up:id);s.tiers[i+1]=s.tiers[i+1].map(id=>id===up?down:id);e.movements.push({id:down,from:i,to:i+1},{id:up,from:i+1,to:i})}}let winners=levels[0].map(g=>g[0].id),seconds=levels[0].map(g=>g[1].id);ids=winners.flatMap((id,i)=>[id,seconds[(i+1)%seconds.length]])}else ids=ms.map(m=>m.winner);if(ids.length>1){let dt=new Date(date+'T00:00:00Z');do{dt.setUTCDate(dt.getUTCDate()+4)}while(c.queue.some(x=>x.date===dt.toISOString().slice(0,10)));c.queue.push({date:dt.toISOString().slice(0,10),ei:d.ei,phase:'ko',pairs:ids.filter((_,i)=>i%2===0).map((a,i)=>({a,b:ids[2*i+1]}))})}else e.winner=ids[0]}}}
c.queue.sort((a,b)=>a.date.localeCompare(b.date));c.last={date,results};if(!c.queue.length){for(let e of c.events){e.groups.forEach(g=>g.rows=rankN(g.rows));s.history.push(e)}for(let t of s.teams)t.r=Math.max(25,Math.min(99,Math.round(t.r*.9+(t.points-1000)/100+(rng()-.5)*2)));s.year++;recordStrengthN(s,s.year);c.events=[]}return c.last}
if(typeof module!=='undefined')Object.assign(module.exports,{calendarN,scheduleN,nextN,rrN});

// Live preview is transactional: only the completed date replaces the saved state.
function prepareLiveN(s,rng=Math.random){const {history,...current}=s;const after=JSON.parse(JSON.stringify(current));after.history=[...history];const day=nextN(after,rng);const times=(n,start,length)=>Array.from({length:n},()=>start+1+Math.floor(rng()*length)).sort((a,b)=>a-b);const goals=day.results.map(r=>r.games.map(m=>({a:times(m.regulationX??m.x,0,90).concat(times(m.x-(m.regulationX??m.x),90,30)),b:times(m.regulationY??m.y,0,90).concat(times(m.y-(m.regulationY??m.y),90,30))})));after.calendar.last={...day,results:day.results.map((r,i)=>({...r,games:r.games.map((m,j)=>({...m,goalMinutes:goals[i][j]}))}))};return {after,day,goals,endMinute:day.results.some(r=>r.games.some(m=>m.extra))?120:90};}
function visibleLiveN(l,minute){return l.day.results.map((r,i)=>({name:r.name,phase:r.phase,games:r.games.map((m,j)=>{let end=m.extra?120:90;if(minute>=end)return {...m,goalMinutes:l.goals[i][j]};let {regulationX,regulationY,extra,aggregateX,aggregateY,...rest}=m;let a=l.goals[i][j].a.filter(t=>t<=minute),b=l.goals[i][j].b.filter(t=>t<=minute);return {...rest,x:a.length,y:b.length,goalMinutes:{a,b},pen:false,winner:null,...(minute>=90&&extra?{extra:true}:{})}})}));}
if(typeof module!=='undefined')Object.assign(module.exports,{prepareLiveN,visibleLiveN,rankN});

function setStrengthN(s,id,value){let t=s.teams.find(t=>t.id===id),v=Number(value);if(!t||String(value).trim()===''||!Number.isInteger(v)||v<25||v>99)return false;t.r=v;return true}
function upcomingN(s){scheduleN(s);let c=s.calendar,date=c.queue[0].date;return c.queue.filter(d=>d.date===date).map(d=>{let e=c.events[d.ei],phase=phaseLabelN(e,d);return {name:e.name,phase,pairs:d.pairs.map(p=>({...p,venue:venueN(e,d,p),group:d.phase==='group'?groupLabelN(e,p.gi):''}))}})}
if(typeof module!=='undefined')Object.assign(module.exports,{setStrengthN,upcomingN});

function groupStatsN(g,id){let w=0,d=0,l=0;for(let m of g.games){if(m.a!==id&&m.b!==id)continue;let x=m.a===id?m.x:m.y,y=m.a===id?m.y:m.x;if(x>y)w++;else if(x===y)d++;else l++}return {played:w+d+l,w,d,l}}
function roundNameN(n){return ({16:'Sechzehntelfinale',8:'Achtelfinale',4:'Viertelfinale',2:'Halbfinale',1:'Finale'})[n]||'K.-o.-Phase'}
if(typeof module!=='undefined')Object.assign(module.exports,{groupStatsN,roundNameN});

function groupLabelN(e,gi){if((e.kind==='nl'||e.kind==='cnl')&&e.tierGroups){let offset=0;for(let i=0;i<e.tierGroups.length;i++){if(gi<offset+e.tierGroups[i])return 'Liga '+String.fromCharCode(65+i)+' · Gruppe '+(gi-offset+1);offset+=e.tierGroups[i]}}return 'Gruppe '+String.fromCharCode(65+gi)}
function phaseLabelN(e,d){return d.label||(d.phase==='ko'?roundNameN(d.pairs.length):d.phase==='friendly'?'Freundschaftsspiele':qualificationDayN(e,Math.max(0,...e.groups.map(g=>Math.floor(g.games.length/Math.max(1,Math.floor(g.rows.length/2)))))))}
function groupedMatchesN(ms){let groups=new Map();for(let m of ms){let k=m.group||'Begegnungen';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m)}return [...groups]}
if(typeof module!=='undefined')Object.assign(module.exports,{groupedMatchesN,groupLabelN});

function favoritesN(s){return Array.isArray(s.favorites)?s.favorites.filter(id=>s.teams.some(t=>t.id===id)):s.favorite?[s.favorite]:[]}
function toggleFavoriteN(s,id){if(!s.teams.some(t=>t.id===id))return false;let f=favoritesN(s);s.favorites=f.includes(id)?f.filter(x=>x!==id):[...f,id];return true}
function nationEventsN(s,id){return (s.calendar?.events||[]).flatMap((e,i)=>{let gi=e.groups.findIndex(g=>g.rows.some(r=>r.id===id));let next=s.calendar.queue.find(d=>d.ei===i&&d.pairs.some(p=>p.a===id||p.b===id));if(gi<0&&!next&&!e.rounds.some(r=>r.some(m=>m.a===id||m.b===id)))return [];return [{i,name:e.name,group:gi<0?'':groupLabelN(e,gi),rank:gi<0?null:rankN(e.groups[gi].rows).findIndex(r=>r.id===id)+1,next:next?.date,phase:next?phaseLabelN(e,next):'',opponent:next?.pairs.find(p=>p.a===id||p.b===id),completed:!s.calendar.queue.some(d=>d.ei===i)}]})}
if(typeof module!=='undefined')Object.assign(module.exports,{favoritesN,toggleFavoriteN,nationEventsN});

// Reconstruct completed group rounds from the same deterministic round-robin schedule.
function competitionDaysN(e,pending){let days=[];
let counts=e.groups.map(g=>Math.floor(g.rows.length/2));let completed=Math.max(0,...e.groups.map((g,i)=>Math.ceil(g.games.length/Math.max(1,counts[i]))));for(let j=0;j<completed;j++){let games=e.groups.flatMap((g,i)=>g.games.slice(j*counts[i],(j+1)*counts[i]).map(m=>({...m,group:groupLabelN(e,i)})));if(games.length)days.push({title:qualificationDayN(e,j),played:true,games})}for(let [ri,r] of e.rounds.entries())days.push({title:e.roundLabels?.[ri]||((e.kind==='final'||e.kind==='nl'||e.kind==='cnl')?roundNameN(r.length):'Freundschaftsspiele'),played:true,games:r});let next=completed;for(let d of pending){days.push({title:d.label||(d.phase==='group'?qualificationDayN(e,next++):d.phase==='ko'?roundNameN(d.pairs.length):'Freundschaftsspiele'),date:d.date,played:false,games:d.pairs.map(p=>({...p,venue:venueN(e,d,p),group:d.phase==='group'?groupLabelN(e,p.gi):'',x:'–',y:'–'}))})}return days}
if(typeof module!=='undefined')module.exports.competitionDaysN=competitionDaysN;

// Annual snapshots: older saves start recording at their actual current year.
function recordStrengthN(s,year){if(!s.strengthHistory)s.strengthHistory={};if(!s.strengthHistory[year])s.strengthHistory[year]=Object.fromEntries(s.teams.map(t=>[t.id,t.r]));}
function strengthSeriesN(s,id){return Object.entries(s.strengthHistory||{}).filter(([y,v])=>Number.isFinite(v[id])).map(([y,v])=>({year:+y,r:v[id]})).sort((a,b)=>a.year-b.year);}
function nationHistoryN(s,id){return historyEventsN(s).reverse().flatMap(e=>{let gi=e.groups.findIndex(g=>g.rows.some(r=>r.id===id));let ms=e.groups.flatMap(g=>g.games).concat(e.rounds.flat()).filter(m=>m.a===id||m.b===id);if(gi<0&&!ms.length&&!e.qualified?.includes(id))return [];let wins=0,draws=0,losses=0,gf=0,ga=0;for(let m of ms){let a=m.a===id,x=a?m.x:m.y,y=a?m.y:m.x;gf+=x;ga+=y;if(x>y)wins++;else if(x===y)draws++;else losses++;}let result=nationTournamentResultN(e,id);return [{year:e.year,name:e.name,group:gi>=0?groupLabelN(e,gi):'',rank:gi>=0?rankN(e.groups[gi].rows).findIndex(r=>r.id===id)+1:null,result,played:ms.length,wins,draws,losses,gf,ga}];});}
if(typeof module!=='undefined')Object.assign(module.exports,{recordStrengthN,strengthSeriesN,nationHistoryN});

function allTimeN(s,name){let rows=new Map();let get=id=>{if(!rows.has(id))rows.set(id,{id,sp:0,w:0,d:0,l:0,gf:0,ga:0,p:0,titles:0});return rows.get(id)};for(let e of [...s.history,...(s.calendar?.events||[])].filter(e=>e.name===name)){if(e.winner)get(e.winner).titles++;for(let m of e.groups.flatMap(g=>g.games).concat(e.rounds.flat())){let a=get(m.a),b=get(m.b);a.sp++;b.sp++;a.gf+=m.x;a.ga+=m.y;b.gf+=m.y;b.ga+=m.x;if(m.x>m.y){a.w++;b.l++;a.p+=3}else if(m.x<m.y){b.w++;a.l++;b.p+=3}else{a.d++;b.d++;a.p++;b.p++}}}return [...rows.values()].sort((a,b)=>b.p-a.p||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.id.localeCompare(b.id))}
if(typeof module!=='undefined')module.exports.allTimeN=allTimeN;

function preferredEventN(s){let p=s.preferredCompetition;if(!p)return null;let i=(s.calendar?.events||[]).findIndex(e=>e.name===p.name);if(i<0)return null;let e=s.calendar.events[i],gi=p.nation?e.groups.findIndex(g=>g.rows.some(r=>r.id===p.nation)):e.groups.findIndex((g,j)=>groupLabelN(e,j)===p.group);return {i,name:e.name,group:gi<0?'':groupLabelN(e,gi),gi};}
function annualStatsN(s,year){let events=[...s.history,...(s.calendar?.events||[])].filter(e=>e.year===year),games=events.flatMap(e=>e.groups.flatMap(g=>g.games).concat(e.rounds.flat()));return {games:games.length,goals:games.reduce((a,m)=>a+m.x+m.y,0),biggest:[...games].sort((a,b)=>Math.abs(b.x-b.y)-Math.abs(a.x-a.y))[0],highest:[...games].sort((a,b)=>b.x+b.y-a.x-a.y)[0],winners:events.filter(e=>e.winner).map(e=>({name:e.name,id:e.winner}))};}
function medalsN(s,name){let rows=new Map();let add=(id,k)=>{if(!id)return;let r=rows.get(id)||{id,gold:0,silver:0,bronze:0};r[k]++;rows.set(id,r)};for(let e of [...s.history,...(s.calendar?.events||[])]){if(e.name!==name||!e.winner)continue;add(e.winner,'gold');if(e.third)add(e.third,'bronze');let f=e.finalMatch||((e.kind==='final'||e.kind==='nl'||e.kind==='cnl')?e.rounds.at(-1)?.[0]:null);if(f&&[f.a,f.b].includes(e.winner))add(f.a===e.winner?f.b:f.a,'silver')}return [...rows.values()].sort((a,b)=>b.gold-a.gold||b.silver-a.silver||b.bronze-a.bronze||a.id.localeCompare(b.id))}
if(typeof module!=='undefined')Object.assign(module.exports,{preferredEventN,annualStatsN,medalsN});

// Lossless local storage codec. Cloud format stays unchanged.
function packLocalN(s){
 const ids=s.teams.map(t=>t.id), index=new Map(ids.map((id,i)=>[id,i]));
 const snapshots=Object.entries(s.strengthHistory||{}).map(([year,row])=>[year,Object.entries(row).map(([id,r])=>[index.has(id)?index.get(id):id,r])]);
 // Dense snapshots use one value per team; sparse/extended snapshots retain keys.
 const years=snapshots.map(([y,pairs])=>{let dense=pairs.length===ids.length&&pairs.every(([i],j)=>i===j);return [y,dense?pairs.map(p=>p[1]):pairs,dense?1:0]});
 const {strengthHistory,...state}=s;
 return {localFormat:2,state,years,hasStrength:strengthHistory!==undefined};
}
function unpackLocalN(v){
 if(v?.localFormat===undefined)return v;
 if(v.localFormat!==2||!Array.isArray(v.state?.teams)||!Array.isArray(v.years))throw Error('Unbekanntes lokales Speicherformat');
 const ids=v.state.teams.map(t=>t.id), state={...v.state};
 if(v.hasStrength)state.strengthHistory=Object.fromEntries(v.years.map(([y,values,dense])=>{if(!Array.isArray(values)|| (dense&&values.length!==ids.length))throw Error('Ungültiges Stärkearchiv');return [y,Object.fromEntries(dense?values.map((r,i)=>[ids[i],r]):values.map(([i,r])=>[typeof i==='number'?ids[i]:i,r]))]}));
 return state;
}
if(typeof module!=='undefined')Object.assign(module.exports,{packLocalN,unpackLocalN});

function advanceNL20(s,c,e,d,ms,date,rng){
 const enqueue=(phase,pairs,label)=>{let dt=new Date(date+'T00:00:00Z');do{dt.setUTCDate(dt.getUTCDate()+2)}while(c.queue.some(x=>x.date===dt.toISOString().slice(0,10)));c.queue.push({date:dt.toISOString().slice(0,10),ei:d.ei,phase,pairs,label})};
 const swap=(a,b,i)=>{s.tiers[i]=s.tiers[i].map(x=>x===a?b:x);s.tiers[i+1]=s.tiers[i+1].map(x=>x===b?a:x);e.movements.push({id:a,from:i,to:i+1},{id:b,from:i+1,to:i})};
 const pairs=ids=>ids.filter((_,i)=>i%2===0).map((a,i)=>({a,b:ids[2*i+1]}));
 const reverse=ms=>ms.map(m=>({a:m.b,b:m.a,carry:m.y-m.x,firstX:m.x,firstY:m.y}));
 if(d.phase==='group'){let offset=0,levels=e.tierGroups.map(n=>{let g=e.groups.slice(offset,offset+n).map(g=>rankN(g.rows));offset+=n;return g});e.movements=[];e.playoffs=[];for(let i=0;i<3;i++){let count=Math.min(levels[i].length,levels[i+1].length);let downs=rankN(levels[i].map(g=>g.at(-1))).slice(-count),ups=rankN(levels[i+1].map(g=>g[0])).slice(0,count);for(let j=0;j<count;j++)swap(downs[j].id,ups[j].id,i);let upper=rankN(levels[i].map(g=>g.at(-2)).filter(r=>r&&!downs.includes(r))),lower=rankN(levels[i+1].map(g=>g[1]).filter(r=>r&&!ups.includes(r)));if(i===2)upper=rankN(levels[i].map(g=>g.at(-1)).filter(r=>!downs.includes(r)));for(let j=0;j<Math.min(upper.length,lower.length);j++)e.playoffs.push({a:upper[j].id,b:lower[j].id,tier:i});}let w=levels[0].map(g=>g[0].id),r=levels[0].map(g=>g[1].id);enqueue('first',pairs(w.flatMap((id,i)=>[r[(i+1)%r.length],id])),'Viertelfinale · Hinspiel');}
 else if(d.label==='Viertelfinale · Hinspiel')enqueue('return',reverse(ms),'Viertelfinale · Rückspiel');
 else if(d.label==='Viertelfinale · Rückspiel'){let ids=ms.map(m=>m.winner);e.host=ids[Math.floor(rng()*ids.length)];enqueue('ko',pairs(ids),'Halbfinale');}
 else if(d.label==='Halbfinale'){e.finalists=ms.map(m=>m.winner);enqueue('ko',pairs(ms.map(m=>m.a===m.winner?m.b:m.a)),'Spiel um Platz 3');}
 else if(d.label==='Spiel um Platz 3'){e.third=ms[0].winner;enqueue('ko',pairs(e.finalists),'Finale');}
 else if(d.label==='Finale'){e.winner=ms[0].winner;e.finalMatch=ms[0];if(e.playoffs.length)enqueue('first',e.playoffs.map(p=>({a:p.b,b:p.a})),'Relegation · Hinspiel');}
 else if(d.label==='Relegation · Hinspiel')enqueue('return',reverse(ms),'Relegation · Rückspiel');
 else if(d.label==='Relegation · Rückspiel'){e.playoffResults=ms.map((m,i)=>{let p=e.playoffs[i];if(m.winner===p.b)swap(p.a,p.b,p.tier);return {...p,winner:m.winner}});}
}

if(typeof module!=='undefined')Object.assign(module.exports,{hostN,venueN});

function advanceCNL(s,c,e,d,ms,date,rng){
 const enqueue=(ids,label)=>{let dt=new Date(date+'T00:00:00Z');do{dt.setUTCDate(dt.getUTCDate()+2)}while(c.queue.some(x=>x.date===dt.toISOString().slice(0,10)));c.queue.push({date:dt.toISOString().slice(0,10),ei:d.ei,phase:'ko',label,pairs:ids.filter((_,i)=>i%2===0).map((a,i)=>({a,b:ids[2*i+1]}))})};
 if(d.phase==='group'){let offset=0,levels=e.tierGroups.map(n=>{let gs=e.groups.slice(offset,offset+n).map(g=>rankN(g.rows));offset+=n;return gs});e.movements=[];for(let i=0;i<2;i++){let count=2,downs=rankN(levels[i].map(g=>g.at(-1))).slice(-count),ups=rankN(levels[i+1].map(g=>g[0])).slice(0,count);for(let j=0;j<count;j++){let a=downs[j].id,b=ups[j].id;s.concacafTiers[i]=s.concacafTiers[i].map(x=>x===a?b:x);s.concacafTiers[i+1]=s.concacafTiers[i+1].map(x=>x===b?a:x);e.movements.push({id:a,from:i,to:i+1},{id:b,from:i+1,to:i})}}let [a,b]=levels[0];enqueue([a[0].id,b[3].id,b[0].id,a[3].id,a[1].id,b[2].id,b[1].id,a[2].id],'Viertelfinale');}
 else if(d.label==='Viertelfinale'){let ids=ms.map(m=>m.winner);e.host=ids[Math.floor(rng()*ids.length)];enqueue(ids,'Halbfinale')}
 else if(d.label==='Halbfinale'){e.finalists=ms.map(m=>m.winner);enqueue(ms.map(m=>m.a===m.winner?m.b:m.a),'Spiel um Platz 3')}
 else if(d.label==='Spiel um Platz 3'){e.third=ms[0].winner;enqueue(e.finalists,'Finale')}
 else if(d.label==='Finale'){e.winner=ms[0].winner;e.finalMatch=ms[0]}
}

// Presentation preferences never alter the sporting calendar or result engine.
const followCompetitionsN=['Weltmeisterschaft','Europameisterschaft','Nations League','Copa América','Afrika-Cup','Asienmeisterschaft','Gold Cup','CONCACAF Nations League','OFC Nations Cup','Freundschaftsspiele'];
function followKeyN(name){if(name.startsWith('WM-Qualifikation'))return 'Weltmeisterschaft';if(name.startsWith('EM-Qualifikation'))return 'Europameisterschaft';return name.replace(/-Qualifikation.*$/,'')}
function followsN(s,name){return !Array.isArray(s.followCompetitions)||s.followCompetitions.includes(followKeyN(name))||!followCompetitionsN.includes(followKeyN(name))}
function activeUpcomingN(s){return upcomingN(s).filter(d=>followsN(s,d.name))}
function skipAutomaticN(s,rng=Math.random,limit=500){let count=0,startYear=s.year;while(count<limit&&s.year===startYear&&!activeUpcomingN(s).length){nextN(s,rng);count++}return count}
function prepareFollowLiveN(s,rng=Math.random){let l=prepareLiveN(s,rng),indices=l.day.results.map((r,i)=>followsN(s,r.name)?i:-1).filter(i=>i>=0);return {...l,day:{...l.day,results:indices.map(i=>l.day.results[i])},goals:indices.map(i=>l.goals[i]),endMinute:indices.some(i=>l.day.results[i].games.some(m=>m.extra))?120:90}}
if(typeof module!=='undefined')Object.assign(module.exports,{followCompetitionsN,followKeyN,followsN,activeUpcomingN,skipAutomaticN,prepareFollowLiveN});

function tournamentPlacementsN(event){
 const rounds=event.rounds||[];
 const labels=event.roundLabels||[];
 const known=label=>rounds[labels.indexOf(label)];
 const last=rounds.at(-1);
 const final=event.finalMatch||known('Finale')?.[0]||
   (!labels.length&&last?.length===1?last[0]:null);
 const loser=(game,winner=game?.winner)=>game&&winner
   ?game.a===winner?game.b:game.b===winner?game.a:null
   :null;
 const bronze=known('Spiel um Platz 3')?.[0];
 const third=event.third||bronze?.winner;
 const semifinal=known('Halbfinale')||(!labels.length&&rounds.at(-2)?.length===2?rounds.at(-2):[]);
 const semifinalists=semifinal.map(game=>loser(game)).filter(Boolean);
 const fourth=loser(bronze,third)||(semifinalists.length===2&&semifinalists.includes(third)
   ?semifinalists.find(id=>id!==third):null);
 return {places:[event.winner,loser(final,event.winner),third,fourth],semifinalists};
}

function nationTournamentResultN(event,id){
 if(event.kind==='qual'){
  if(!event.qualified)return 'Qualifikation läuft';
  return event.qualified.includes(id)?'Qualifiziert':'Nicht qualifiziert';
 }
 if(!['final','nl','cnl'].includes(event.kind))return 'Teilnahme';
 const {places,semifinalists}=tournamentPlacementsN(event);
 const place=places.indexOf(id);
 if(place>=0)return ['Sieger','Platz 2','Platz 3','Platz 4'][place];
 if(semifinalists.includes(id))return 'Halbfinale';
 for(let i=event.rounds.length-1;i>=0;i--){
  const round=event.rounds[i];
  const phase=event.roundLabels?.[i]||roundNameN(round.length);
  if(!phase.startsWith('Relegation')&&round.some(game=>game.a===id||game.b===id))
   return phase.replace(/ · (Hinspiel|Rückspiel)$/,'');
 }
 if(event.playoffResults?.some(result=>result.a===id||result.b===id))return 'Relegation';
 return 'Gruppenphase';
}

function historyEventsN(state){
 return [...state.history,...(state.calendar?.events||[]).filter(event=>event.winner||event.qualified)]
   .sort((a,b)=>b.year-a.year);
}

function tournamentHistoryN(state){
 return historyEventsN(state).filter(event=>event.winner&&['final','nl','cnl'].includes(event.kind));
}

if(typeof module!=='undefined')Object.assign(module.exports,{tournamentPlacementsN,nationTournamentResultN,tournamentHistoryN});
