'use strict';
const tagN='3.2.0-national';let bindingN=null,busyN=false,pendingN=false,queuedN=false,saveErrorN=false;
const elN=id=>document.getElementById(id),msgN=t=>{elN('statusN').textContent=t;let e=elN('cloudSummaryN');if(e)e.textContent=t};
function renderSaveStatusN(){
 const status=elN('nationalSaveStatus');
 if(!status)return;
 const time=bindingN?bindingN.savedAt:localSavedAtN;
 const date=time?new Date(time):null;
 const saved=date&&Number.isFinite(date.getTime())
  ?'Zuletzt gespeichert: '+date.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})
  :'Speicherzeit noch nicht verfügbar';
 const name=bindingN?'Aktiv: '+bindingN.name:localSavedAtN?'Aktiv: Lokaler Spielstand':'Lokaler Spielstand';
 const state=bindingN
  ?saveErrorN?'Online-Speicherung fehlgeschlagen':pendingN?'Online-Speicherung läuft …':'Automatisches Online-Speichern aktiv'
  :warning?'Lokale Speicherung nicht verfügbar':'Lokal auf diesem Gerät';
 status.textContent=[name,saved,state].join(' · ');
}
function clientN(){return window.parent!==window?window.parent.nationalCloudClient32?.():null}
async function userN(){let c=clientN();if(!c)throw Error('Bitte über das gemeinsame Startmenü anmelden.');let {data,error}=await c.auth.getUser();if(error||!data?.user)throw Error('Bitte anmelden.');let owner=window.parent.nationalOwner32?.();if(owner&&owner!==data.user.id)throw Error('Benutzerkonto gewechselt.');return [c,data.user.id]}
function validateN(v){let expected=freshN().teams.map(t=>t.id).sort().join(',');if(v?.version!==1||!Number.isInteger(v.year)||!Array.isArray(v.history)||!Array.isArray(v.teams)||v.teams.map(t=>t.id).sort().join(',')!==expected||v.teams.some(t=>!Number.isFinite(t.r)||!Number.isFinite(t.points)))throw Error('Ungültiger Nationalmannschaftsspielstand.');return v}
async function taskN(fn){
 if(live){msgN('Bitte zuerst den Live-Spieltag abschließen.');return}
 if(busyN){msgN('Bitte warte, bis der laufende Vorgang abgeschlossen ist.');return}
 busyN=true;
 try{
  if(typeof updateFollowControlsN==='function')updateFollowControlsN();
  await fn();
 }catch(e){msgN(e.message||String(e))}
 finally{
  busyN=false;
  renderSaveStatusN();
  if(queuedN&&!live){queuedN=false;void cloudSaveN()}
  if(typeof updateFollowControlsN==='function')updateFollowControlsN();
 }
}
async function listInnerN(){let [c,u]=await userN();let data;let shared=window.parent?.nationalSharedRows32;if(shared){data=(await shared(c,u)).filter(r=>r.game_version===tagN)}else{let result=await c.from('game_saves').select('id,name,revision,updated_at').eq('user_id',u).eq('game_version',tagN).order('updated_at',{ascending:false});if(result.error)throw result.error;data=result.data||[]}let sel=elN('listN');sel.replaceChildren(...data.map(r=>new Option(r.name+(r.updated_at&&window.parent?.nationalCloudDate32?' · '+window.parent.nationalCloudDate32(r.updated_at):''),r.id)));if(bindingN)sel.value=bindingN.id;return data}
function rememberOnlineN(localTime){
 if(!bindingN||!localTime||(typeof warning!=='undefined'&&warning))return;
 try{
  localStorage.setItem(key+':online',JSON.stringify({
   id:bindingN.id,user:bindingN.user,revision:bindingN.revision,localTime
  }));
 }catch(e){}
}
function restoreOnlineN(rows){
 if(bindingN||!localSavedAtN||warning)return;
 try{
  const saved=JSON.parse(localStorage.getItem(key+':online')||'null');
  if(!saved||saved.localTime!==localSavedAtN||saved.user!==window.parent.nationalOwner32?.())return;
  const row=rows.find(item=>item.id===saved.id&&item.revision===saved.revision);
  if(!row)return;
  bindingN={id:row.id,revision:row.revision,user:saved.user,name:row.name,savedAt:row.updated_at};
  elN('listN').value=row.id;
 }catch(e){}
}
function cloudListN(restore=false){return taskN(async()=>{const rows=await listInnerN();if(restore)restoreOnlineN(rows);msgN(bindingN?'Automatisches Speichern aktiv.':'Du kannst einen neuen Spielstand speichern oder einen vorhandenen laden.')})}
function cloudNewN(){return taskN(async()=>{let [c,u]=await userN(),name=elN('nameN').value.trim();if(!name)throw Error('Bitte Namen eingeben.');let {data,error}=await c.from('game_saves').insert({user_id:u,name,game_version:tagN,game_data:{kind:'national',state:s}}).select('id,revision,updated_at').single();if(error)throw error;bindingN={id:data.id,revision:data.revision,user:u,name,savedAt:data.updated_at||new Date().toISOString()};pendingN=false;saveErrorN=false;rememberOnlineN(typeof localSavedAtN==='undefined'?null:localSavedAtN);await listInnerN();msgN('Spielstand gespeichert. Automatisches Speichern ist aktiv.')})}
function cloudLoadN(){return taskN(async()=>{if(pendingN)throw Error('Bitte zuerst ausstehende Änderungen speichern.');let [c,u]=await userN(),id=elN('listN').value;if(!id)return;let {data,error}=await c.from('game_saves').select('game_data,revision,name,updated_at').eq('id',id).eq('user_id',u).eq('game_version',tagN).single();if(error)throw error;if(data.game_data.kind!=='national')throw Error('Falscher Spielstandtyp.');let v=validateN(data.game_data.state);scheduleN(v);if(!confirm('Nationalmannschaftsspielstand laden?'))return;s=v;bindingN={id,revision:data.revision,user:u,name:data.name||elN('listN').selectedOptions?.[0]?.textContent||'Online-Spielstand',savedAt:data.updated_at};saveErrorN=false;localBlockedN=false;localSavedAtN=null;persistLocalN();rememberOnlineN(localSavedAtN);render();msgN('Geladen; Automatisches Speichern aktiv.')})}
function queueCloudN(){
 if(!bindingN)return;
 pendingN=true;
 if(busyN||live){queuedN=true;return}
 void cloudSaveN();
}
function cloudSaveN(){
 return taskN(async()=>{
  if(!bindingN)throw Error('Bitte zuerst als neuen Spielstand speichern oder einen vorhandenen laden.');
  pendingN=true;
  saveErrorN=false;
  renderSaveStatusN();
  try{
   const [c,u]=await userN(),b=bindingN;
   if(b.user!==u)throw Error('Benutzer gewechselt.');
   queuedN=false;
   const localTime=typeof localSavedAtN==='undefined'?null:localSavedAtN;
   const {data,error}=await c.from('game_saves').update({game_data:{kind:'national',state:s}})
    .eq('id',b.id).eq('user_id',u).eq('game_version',tagN).eq('revision',b.revision).select('revision,updated_at');
   if(error)throw error;
   if(data?.length!==1)throw Error('Speicherkonflikt. Speichere den aktuellen Stand bei Bedarf als neuen Spielstand.');
   b.revision=data[0].revision;
   b.savedAt=data[0].updated_at||new Date().toISOString();
   pendingN=queuedN;
   if(!pendingN&&(typeof warning==='undefined'||!warning))rememberOnlineN(localTime);
   msgN('Automatisch gespeichert: '+(window.parent?.nationalCloudDate32?.(b.savedAt)||new Date(b.savedAt).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})));
  }catch(e){
   saveErrorN=true;
   throw e;
  }
 });
}
window.nationalBusy32=()=>busyN||!!live||pendingN;
function restoreNavN(){let saved={};try{saved=JSON.parse(localStorage.getItem('nationalNav32')||'{}')}catch(e){}document.querySelectorAll('#app details[data-nav], #app section > details').forEach((d,i)=>{let k=d.dataset.nav||d.querySelector('summary')?.textContent||String(i);if(k in saved)d.open=!!saved[k];d.addEventListener('toggle',()=>{saved[k]=d.open;try{localStorage.setItem('nationalNav32',JSON.stringify(saved))}catch(e){}})})}

const regionsN={WORLD:'Weltweit',UEFA:'Europa · UEFA',CAF:'Afrika · CAF',AFC:'Asien · AFC',CONCACAF:'Nord- und Mittelamerika · CONCACAF',CONMEBOL:'Südamerika · CONMEBOL',OFC:'Ozeanien · OFC'};
function regionOfN(e){if(e.region)return e.region;if(e.kind==='qual')return e.name.split(' · ').at(-1);return e.kind==='nl'||e.name==='Europameisterschaft'?'UEFA':'WORLD'}
function competitionNavN(events){return Object.entries(regionsN).map(([id,name])=>{let es=events.filter(e=>regionOfN(e)===id);return `<details data-nav="region-${id}" ${id==='WORLD'||id==='UEFA'?'open':''}><summary>${name} (${es.length})</summary>${es.map(e=>`<details data-nav="event-${e.name}"><summary>${e.name}</summary>${groups(e.groups)}</details>`).join('')||'Keine laufenden Wettbewerbe'}</details>`}).join('')}
function setCompetitionNavN(open){document.querySelectorAll('#app details[data-nav^="region-"]').forEach(d=>d.open=open)}
async function selectedN(){let [c,u]=await userN(),id=elN('listN').value;if(!id)throw Error('Bitte Spielstand auswählen.');let {data,error}=await c.from('game_saves').select('id,name,revision').eq('id',id).eq('user_id',u).eq('game_version',tagN).single();if(error||!data)throw error||Error('Spielstand nicht gefunden.');return [c,u,id,data]}
function cloudRenameN(){return taskN(async()=>{if(pendingN)throw Error('Bitte zuerst ausstehende Änderungen speichern.');let [c,u,id,r]=await selectedN(),name=prompt('Neuer Spielstandname',r.name)?.trim();if(!name)return;let {data,error}=await c.from('game_saves').update({name}).eq('id',id).eq('user_id',u).eq('game_version',tagN).eq('revision',r.revision).select('revision');if(error||data?.length!==1)throw error||Error('Der Spielstand wurde zwischenzeitlich geändert.');if(bindingN?.id===id){if(bindingN.revision===r.revision){bindingN.revision=data[0].revision;bindingN.name=name} else{bindingN=null;msgN('Automatisches Speichern pausiert, weil der Online-Spielstand geändert wurde.');await listInnerN();return}}await listInnerN();msgN('Spielstand umbenannt.')})}
function cloudDeleteN(){return taskN(async()=>{if(pendingN)throw Error('Bitte zuerst ausstehende Änderungen speichern.');let [c,u,id,r]=await selectedN();if(!confirm('Online-Spielstand „'+r.name+'“ wirklich löschen? Lokaler Stand bleibt erhalten.'))return;let {data,error}=await c.from('game_saves').delete().eq('id',id).eq('user_id',u).eq('game_version',tagN).eq('revision',r.revision).select('id');if(error||data?.length!==1)throw error||Error('Der Spielstand wurde zwischenzeitlich geändert.');if(bindingN?.id===id)bindingN=null;await listInnerN();msgN('Online-Spielstand gelöscht. Lokaler Stand erhalten.')})}

async function initializeCloudN(){const params=new URLSearchParams(location.search);await cloudListN(!params.has('new')&&!params.has('save'));let id=params.get('save');if(id){let sel=elN('listN');sel.value=id;if(sel.value===id)await cloudLoadN();else msgN('Gewählter Spielstand nicht verfügbar.')}}
