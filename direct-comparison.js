'use strict';

function summarizeDuels(matches, team, opponent, competition='') {
 const summary={played:0,wins:0,draws:0,losses:0,goals:0,against:0,matches:[]};
 for(const match of matches){
  const home=match.home===team&&match.away===opponent;
  if((!home&&(match.away!==team||match.home!==opponent))||(competition&&match.competition!==competition))continue;
  const scored=home?match.x:match.y, conceded=home?match.y:match.x;
  summary.played++;
  summary[scored>conceded?'wins':scored<conceded?'losses':'draws']++;
  summary.goals+=scored;
  summary.against+=conceded;
  summary.matches.push({...match,scored,conceded});
 }
 return summary;
}

function showDirectComparison(matches, team, opponent, name, period, note) {
 const dialog=document.createElement('dialog');
 dialog.className='duel-dialog';
 dialog.setAttribute('aria-labelledby','duel-title');
 const element=(tag,value,parent=dialog)=>{
  const node=document.createElement(tag);
  node.textContent=value;
  parent.append(node);
  return node;
 };
 const form=element('form','');
 form.method='dialog';
 element('button','Schließen',form);
 element('h2','Direkter Vergleich').id='duel-title';
 element('h3',name(team));
 const controls=element('div','');
 controls.className='duel-controls';
 const opponentSelect=element('select','',element('label','Gegner ',controls));
 const competition=element('select','',element('label','Wettbewerb ',controls));
 const summary=element('p','');
 summary.setAttribute('aria-live','polite');
 const caveat=element('p',note);
 caveat.className='duel-note';
 const recent=element('ul','');
 const involved=matches.filter(m=>m.home===team||m.away===team);
 const opponents=new Set(involved.map(m=>m.home===team?m.away:m.home));
 if(opponent&&opponent!==team)opponents.add(opponent);
 function option(select,value,label){
  const entry=element('option',label,select);
  entry.value=value;
 }
 option(opponentSelect,'','Gegner auswählen');
 for(const id of [...opponents].sort((a,b)=>name(a).localeCompare(name(b),'de')))option(opponentSelect,id,name(id));
 opponentSelect.value=opponent&&opponents.has(opponent)?opponent:'';
 function refresh(){
  recent.replaceChildren();
  if(!opponentSelect.value){
   summary.textContent=opponents.size?'Wähle einen Gegner.':'Für diese Mannschaft sind noch keine Begegnungen erfasst.';
   return;
  }
  const stats=summarizeDuels(involved,team,opponentSelect.value,competition.value);
  summary.textContent=stats.played?`${stats.played} ${stats.played===1?'Spiel':'Spiele'} · ${stats.wins} S · ${stats.draws} U · ${stats.losses} N · ${stats.goals}:${stats.against} Tore`:'Für diese Auswahl sind keine Begegnungen erfasst.';
  const displayed=stats.matches.reverse().sort((a,b)=>b.year-a.year||String(b.date||'').localeCompare(String(a.date||''))).slice(0,5);
  for(const m of displayed){
   const decision=m.penaltyWinner?' · i. E. '+name(m.penaltyWinner):'';
   element('li',`${m.date?m.date.split('-').reverse().join('.'):period(m.year)} · ${m.competition} · ${m.scored}:${m.conceded}${decision}`,recent);
  }
 }
 function updateCompetitions(){
  competition.replaceChildren();
  option(competition,'','Alle Wettbewerbe');
  const opponent=opponentSelect.value;
  const paired=involved.filter(m=>m.home===opponent||m.away===opponent);
  for(const value of [...new Set(paired.map(m=>m.competition))].sort((a,b)=>a.localeCompare(b,'de')))option(competition,value,value);
  competition.disabled=!paired.length;
  refresh();
 }
 opponentSelect.onchange=updateCompetitions;
 competition.onchange=refresh;
 updateCompetitions();
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 dialog.showModal();
}

if(typeof module!=='undefined')module.exports={summarizeDuels};
