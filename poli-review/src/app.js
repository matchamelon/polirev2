/* ===== POLI REV — APP ===== */
(function(){
"use strict";
var P = window.POLI || {topics:[],problems:[],viz:{},cheat:{},alac:{}};
var TOPICS = P.topics, PROBS = P.problems, VIZ = P.viz||{}, CHEAT = P.cheat||{}, ALAC = P.alac||{};
var DECK = P.deck||[];
var CASES = P.cases||[], CCLUST = P.caseClusters||[];

/* ---------- STORAGE ---------- */
var LS = {
  get:function(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
var mastery = LS.get('poli.mastery',{});
var answers = LS.get('poli.answers',{});

/* ---------- THEME ---------- */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  LS.set('poli.theme',t);
  var b=document.getElementById('themeBtn');
  if(b){ b.innerHTML = t==='dark' ? '<span>☀️</span><span>Light</span>' : '<span>🌙</span><span>Dark</span>'; }
}
applyTheme(LS.get('poli.theme','dark'));

/* ---------- HELPERS ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function arr(x){ if(x==null) return []; return Array.isArray(x)?x:[x]; }
function byId(id){ for(var i=0;i<TOPICS.length;i++) if(TOPICS[i].id===id) return TOPICS[i]; return null; }
function idxOf(id){ for(var i=0;i<TOPICS.length;i++) if(TOPICS[i].id===id) return i; return -1; }
var LETTERS='ABCDEFGH';

function setPane(which,html){
  var el=document.getElementById(which==='learn'?'pane':'pane-'+which);
  if(el) el.innerHTML=html;
}


/* ---------- generate case-doctrine cloze cards from the case bank ---------- */
function caseTopic(cl){
  var m={c1:'immunity',c2:'separation',c3:'inquiries',c4:'inquiries',c5:'oversight',c6:'judicialpower',
         c7:'appointments',c8:'encroach',c9:'appropriations',c10:'separation',c11:'encroach',c12:'adminlaw',
         c13:'termlimits',c14:'concom',c15:'adminlaw',c16:'adminlaw',c17:'adminlaw',c18:'powers',
         c19:'economics',c20:'environment',c21:'elections',c22:'concom',c23:'concom'};
  return m[cl]||'state';
}
(function buildCaseCards(){
  if(!CASES.length) return;
  CASES.forEach(function(k){
    var answers=[], n=0;
    var q=String(k.doc).replace(/\{\{(.+?)\}\}/g,function(_,g){ answers.push(g); n++; return '{'+n+'}'; });
    if(n) q=q;
    if(!n) return;
    DECK.push({
      id:'cz_'+k.id, topic:caseTopic(k.cl), kind:'doctrine', caseId:k.id,
      src:k.name, q:q, a:answers,
      note:'<b>'+esc(k.name)+'</b>'+(k.cite?' · '+esc(k.cite):'')+'<br>'+stripKeys(k.rule)
    });
  });
})();

/* ---------- TABS ---------- */
var TABS=[['learn','📚 Learn'],['deck','🃏 Flashcards'],['cases','📎 Cases & Doctrines'],['practice','✍️ Practice'],['viz','🧠 Visual Aids'],['cheat','⚡ Cheat Sheet'],['alac','🎯 ALAC Guide']];
var PANE={learn:'',deck:'',cases:'',practice:'',viz:'',cheat:'',alac:''};
var state={tab:'learn',topic:TOPICS[0]?TOPICS[0].id:null,practiceFilter:'all',shuffle:false,order:null,deckTopic:'all',deckOrder:null,deckIdx:0,deckSeen:{},deckKind:'all',caseFilter:'all',caseQuery:'',caseDeck:null,caseIdx:0,caseOrder:null,caseSeen:{},caseRule:{},caseMode:'recall'};

function renderTabs(){
  var h='';
  TABS.forEach(function(t){
    h+='<button class="tab'+(state.tab===t[0]?' on':'')+'" data-tab="'+t[0]+'">'+t[1]+'</button>';
  });
  document.getElementById('tabs').innerHTML=h;
}

function go(tab){
  state.tab=tab;
  renderTabs();
  ['learn','deck','cases','practice','viz','cheat','alac'].forEach(function(v){
    var el=document.getElementById('view-'+v);
    if(!el) return;
    el.classList.toggle('on', v===tab);
  });
  if(tab==='learn'){ var pi=document.getElementById('searchInput'); if(pi && !pi.value.trim()) renderLearn(); }
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---------- SIDEBAR ---------- */
function topicProgress(t){
  var total=t.rules.length, done=0;
  t.rules.forEach(function(r,i){ if(mastery[t.id+':'+i]) done++; });
  return {total:total,done:done};
}
function renderSide(){
  var h='';
  var groups=[['Art. II & I — Foundations',0,4],['Art. XI & VIII — Immunity & Branches',4,6],['Legislative',6,12],['Administrative',12,13],['Powers of the State',13,17],['Election Law',17,19],['Judicial, Commissions & Fiscal',19,23]];
  groups.forEach(function(g){
    var items=TOPICS.slice(g[1],g[2]);
    if(!items.length) return;
    h+='<div class="side-group">'+g[0]+'</div>';
    items.forEach(function(t){
      var pr=topicProgress(t);
      var done = pr.done>=pr.total && pr.total>0;
      h+='<button class="side-item'+(state.topic===t.id?' on':'')+(done?' done':'')+'" data-topic="'+t.id+'">'+
         '<span class="dot"></span><i>'+t.icon+'</i><span>'+t.n+'. '+esc(t.title.replace(/ —.*/,'').replace(/ — /g,' — '))+'</span></button>';
    });
  });
  document.getElementById('side').innerHTML=h;
}

/* ---------- LEARN ---------- */
function ruleBlock(t,r,i){
  var id=t.id+':'+i;
  var mast = mastery[id]?' checked':'';
  var h='<div class="rule" data-rule="'+id+'">';
  h+='<div class="rule-hd"><span class="num">'+String(i+1).padStart(2,'0')+'</span>';
  h+='<h3>'+r.t+'</h3><span class="chev">▶</span></div>';
  h+='<div class="rule-bd">';
  if(r.c && arr(r.c).length){
    h+='<div class="case-tag">📎 '+arr(r.c).map(esc).join(' · ')+'</div>';
  }
  h+='<div class="blk"><div class="blk-l rule-l">◆ The Rule</div><p>'+r.rule+'</p></div>';
  var xp=arr(r.xpn).filter(Boolean);
  if(xp.length){
    h+='<div class="blk"><div class="blk-l xpn-l">↳ Exception'+(xp.length>1?'s':'')+'</div><div class="exc">'+
       xp.map(function(x){return '<p>'+x+'</p>';}).join('')+'</div></div>';
  }
  var xx=arr(r.xxpn).filter(Boolean);
  if(xx.length){
    h+='<div class="blk"><div class="blk-l xxpn-l">↳↳ Exception to the Exception</div><div class="exc2">'+
       xx.map(function(x){return '<p>'+x+'</p>';}).join('')+'</div></div>';
  }
  if(r.verb){
    h+='<div class="blk"><div class="blk-l verb-l">❝ Verbatim — gamitin sa Legal Basis</div><div class="verbatim">'+r.verb+'</div></div>';
  }
  if(r.aid){
    h+='<div class="blk"><div class="blk-l aid-l">★ Memory Aid</div><div class="aid">'+r.aid+'</div></div>';
  }
  h+='<label class="mastered"><input type="checkbox" data-mast="'+id+'"'+mast+'> Naintindihan ko \'to — mark as mastered</label>';
  h+='</div></div>';
  return h;
}

function renderLearn(){
  var t = byId(state.topic) || TOPICS[0];
  if(!t) return;
  var pr=topicProgress(t);
  var h='<div class="topic-head">';
  h+='<div class="kicker">Topic '+t.n+' · '+t.date+'</div>';
  h+='<h2>'+t.icon+' '+t.title+'</h2>';
  h+='<p>'+t.sub+'</p>';
  h+='<div class="head-row">'+
     '<span class="pill gold">'+t.rules.length+' rules</span>'+
     '<span class="pill cyan">'+pr.done+'/'+pr.total+' mastered</span>'+
     '<button class="btn" id="pracTopicBtn" data-topic="'+t.id+'">Practice this topic →</button>'+
     '<button class="btn" id="deckTopicBtn" data-topic="'+t.id+'">🃏 Flashcards →</button>'+
     '<button class="btn" id="vizTopicBtn" data-topic="'+t.id+'">See the mind map →</button>'+
     '</div></div>';
  h+= t.rules.map(function(r,i){ return ruleBlock(t,r,i); }).join('');
  setPane('learn',h);
  renderSide();
}

/* ---------- SEARCH ---------- */
function doSearch(q){
  q=(q||'').trim().toLowerCase();
  var pane=document.getElementById('pane');
  if(!q){ renderLearn(); return; }
  var terms=q.split(/\s+/).filter(Boolean);
  var hits=[];
  TOPICS.forEach(function(t){
    t.rules.forEach(function(r,i){
      var hay=[r.t,r.rule,arr(r.xpn).join(' '),arr(r.xxpn).join(' '),r.aid,arr(r.c).join(' '),r.verb,t.title,t.sub].join(' ').toLowerCase();
      var all=true;
      for(var k=0;k<terms.length;k++){ if(hay.indexOf(terms[k])<0){ all=false; break; } }
      if(all) hits.push({t:t,r:r,i:i});
    });
  });
  var h='<div class="topic-head"><div class="kicker">Search</div><h2>'+hits.length+' result'+(hits.length===1?'':'s')+' for “'+esc(q)+'”</h2></div>';
  if(!hits.length){ h+='<div class="empty">Wala akong mahanap. Try “immunity”, “term”, “publication”, o “Sec. 78”.</div>'; }
  else {
    h+=hits.slice(0,120).map(function(x){
      return '<div class="rule open"><div class="rule-hd" style="cursor:default"><span class="num">'+x.t.n+'</span><h3>'+x.r.t+
        '<div style="font-size:12px;color:var(--txt3);font-weight:500;margin-top:3px">'+esc(x.t.title)+'</div></h3></div>'+
        '<div class="rule-bd"><div class="blk"><p>'+x.r.rule+'</p></div>'+
        (x.r.verb?'<div class="blk"><div class="blk-l verb-l">❝ Verbatim</div><div class="verbatim">'+x.r.verb+'</div></div>':'')+
        (x.r.aid?'<div class="blk"><div class="aid">'+x.r.aid+'</div></div>':'')+
        '<div class="blk"><button class="btn" data-goto="'+x.t.id+'">Open Topic '+x.t.n+' →</button></div>'+
        '</div></div>';
    }).join('');
  }
  pane.innerHTML=h;
}


/* ---------- FLASHCARDS ---------- */
function deckCards(){
  var base = (state.deckTopic==='all') ? DECK.slice() : DECK.filter(function(c){ return c.topic===state.deckTopic; });
  if(state.deckKind && state.deckKind!=='all') base = base.filter(function(c){ return c.kind===state.deckKind; });
  if(state.deckOrder && state.deckOrder.length===base.length){
    var src = base.slice();
    base = state.deckOrder.map(function(i){ return src[i]; });
  }
  return base;
}
function blankHTML(card,i){
  var seen = !!state.deckSeen[card.id+':'+i];
  var full = String(card.a[i]||'');
  var short = full.split(/\s+/).length>4 ? full.split(/\s+/).slice(0,3).join(' ')+'…' : full;
  var pad = Math.min(320, Math.max(76, short.length*8.6+26));
  var tip = seen ? '' : ('Hint: '+short);
  return '<span class="blank'+(seen?' shown':'')+'" data-blank="'+i+'" title="'+esc(tip)+'"'+
         ' style="min-width:'+Math.round(pad)+'px">'+(seen?esc(full):'?')+'</span>';
}
function deckQuestionHTML(card){
  return card.q.replace(/\{(\d+)\}/g,function(_,d){
    var i=parseInt(d,10)-1;
    return blankHTML(card,i);
  });
}
function deckCardHTML(card,pos,total){
  var t=byId(card.topic)||{n:'?',title:''};
  var anySeen = card.a.some(function(_,i){ return state.deckSeen[card.id+':'+i]; });
  var allSeen = card.a.every(function(_,i){ return state.deckSeen[card.id+':'+i]; });
  var h='<div class="fcard">';
  h+='<div class="fcard-meta"><span class="pill gold">'+t.n+'. '+esc(t.title.replace(/ —.*/,''))+'</span>'+
     '<span class="kbadge '+card.kind+'">'+card.kind+'</span>'+
     (card.src?'<span class="pill">'+esc(card.src)+'</span>':'')+
     '<span class="fcard-n">'+pos+' / '+total+'</span></div>';
  h+='<div class="fcard-q">'+deckQuestionHTML(card)+'</div>';
  h+='<div class="fcard-hint">'+(allSeen?'Lahat ng blank naka-reveal na. Basahin mo ulit nang malakas — ':'Click a blank para lumabas ang word. ')+
     '<kbd>space</kbd> reveal · <kbd>←</kbd> <kbd>→</kbd> next</div>';
  if(anySeen){
    h+='<div class="fcard-ans"><h5>Answer'+(card.a.length>1?'s':'')+'</h5>';
    h+='<p style="font-family:var(--mono);color:var(--green);font-weight:700">'+card.a.map(esc).join(' · ')+'</p>';
    if(card.note) h+='<p class="q">'+card.note+'</p>';
    h+='</div>';
  }
  h+='</div>';
  return h;
}
function renderDeck(){
  if(!DECK.length){ setPane('deck','<div class="empty">Wala pang flashcards.</div>'); return; }
  var list=deckCards();
  if(state.deckIdx>=list.length) state.deckIdx=0;
  if(state.deckIdx<0) state.deckIdx=list.length-1;
  var card=list[state.deckIdx];
  var seenN=0;
  list.forEach(function(c){ if(c.a.every(function(_,i){return state.deckSeen[c.id+':'+i];})) seenN++; });

  var h='<div class="topic-head"><div class="kicker">Flashcards · fill in the blanks</div><h2>🃏 Deck — Verbatims, Doctrines & Numbers</h2>'+
        '<p>Isang card lang sa isang pagkakataon. Fill in the blank muna sa utak mo, <b>tapos i-click ang blank</b> para lumabas ang exact word. '+
        'Kasama na ang <b>case doctrines</b> mula sa Case Bank. Lalawiganin '+(DECK.length)+' cards.</p></div>';

  h+='<div class="deckbar"><select id="deckTopic"><option value="all">All topics ('+DECK.length+')</option>';
  TOPICS.forEach(function(t){
    var n=DECK.filter(function(c){return c.topic===t.id;}).length;
    if(n) h+='<option value="'+t.id+'"'+(state.deckTopic===t.id?' selected':'')+'>'+t.n+'. '+esc(t.title.replace(/ —.*/,''))+' ('+n+')</option>';
  });
  h+='</select>';
  h+='<select id="deckKind"><option value="all">All kinds ('+DECK.length+')</option>';
  [['verbatim','❝ Verbatims'],['doctrine','⚖️ Doctrines'],['rule','◆ Rules'],['number','🔢 Numbers']].forEach(function(kk){
    var n=DECK.filter(function(c){return c.kind===kk[0];}).length;
    if(n) h+='<option value="'+kk[0]+'"'+(state.deckKind===kk[0]?' selected':'')+'>'+kk[1]+' ('+n+')</option>';
  });
  h+='</select>';
  h+='<button class="btn" id="deckShuffle">🔀 Shuffle</button>';
  h+='<button class="btn" id="deckReset">↺ Reset reveals</button>';
  h+='<span class="pill cyan">'+seenN+' / '+list.length+' cards done</span></div>';

  h+='<div class="deck">'+deckCardHTML(card,state.deckIdx+1,list.length)+'</div>';

  h+='<div class="decknav" style="margin-top:14px">'+
     '<button class="btn" id="deckPrev">← Prev</button>'+
     '<button class="btn primary" id="deckReveal">Reveal all</button>'+
     '<button class="btn" id="deckNext">Next →</button>'+
     '<div class="dots">';
  var mx=Math.min(list.length,90);
  for(var i=0;i<mx;i++){
    var c=list[i];
    var seen=c.a.every(function(_,k){ return state.deckSeen[c.id+':'+k]; });
    h+='<i class="'+(i===state.deckIdx?'on':'')+(seen?' see':'')+'"></i>';
  }
  h+='</div></div>';

  h+='<div class="note"><b>Drawingin mo ito sa exam:</b> i-cover ang answer, tapos i-recite ang buong rule kasama ang exception at exception-to-exception. '+
     'Ang mga <span class="kbadge verbatim">verbatim</span> cards ang direktang isusulat mo sa <b>Legal Basis</b>.</div>';

  setPane('deck',h);
}


/* ---------- CASE BANK ---------- */
function markKeys(txt){
  return String(txt).replace(/\{\{(.+?)\}\}/g,'<b class="key">$1</b>');
}
function stripKeys(txt){ return String(txt).replace(/\{\{(.+?)\}\}/g,'$1'); }
function caseCard(k){
  var h='<div class="ccase" id="c_'+k.id+'">';
  h+='<div class="ccase-hd"><h4>'+esc(k.name)+'</h4>'+(k.cite?'<span class="cite">'+esc(k.cite)+'</span>':'')+'</div>';
  h+='<div class="ccase-bd">';
  h+='<div class="lb doc">❝ Doctrine — quote ito</div>';
  h+='<div class="doct">'+markKeys(k.doc)+'</div>';
  h+='<div class="lb rul" style="margin-top:13px">◆ The complete rule, summarized</div>';
  h+='<div class="rulebox">'+markKeys(k.rule)+'</div>';
  h+='<div class="cbtns">'+
     '<button class="cbtn" data-deckcase="'+k.id+'">🃏 Drill this as flashcards</button>'+
     '<button class="cbtn gold" data-alac="'+k.id+'">🎯 ALAC scaffold</button>'+
     '<button class="cbtn" data-copy="'+k.id+'">📋 Copy doctrine</button>'+
     '</div>';
  h+='<div class="ccase-alac" data-alacbody="'+k.id+'"></div>';
  h+='</div></div>';
  return h;
}
function alacScaffold(k){
  var m=stripKeys(k.rule);
  var ruleOnly=m.split(/Qualification|Exception/)[0].trim();
  var h='<p class="hint">Puno-an mo na lang ang fact-specific parts. Ang Legal Basis ay galing mismo sa case.</p>';
  h+='<div class="alac">'+
     alacRow('A — Answer','<span class="fill">[Sagutin mo: valid/void, oo/hindi, sino ang may jurisdiction]</span>')+
     alacRow('L — Legal Basis','<b>'+esc(k.name)+'</b>. '+esc(ruleOnly))+
     alacRow('A — Application','<span class="fill">[I-apply sa facts: pangalanan ang act, ang parties, ang effect]</span>')+
     alacRow('C — Conclusion','<span class="fill">[Isang linya: restate the Answer + the consequence]</span>')+
     '</div>';
  return h;
}
function caseList(){
  var f=state.caseFilter||'all';
  var q=(state.caseQuery||'').toLowerCase().trim();
  var toks=q?q.split(/\s+/):[];
  var list=CASES.filter(function(k){
    if(f!=='all' && k.cl!==f) return false;
    if(!toks.length) return true;
    var hay=(k.name+' '+stripKeys(k.rule)+' '+stripKeys(k.doc)+' '+(k.cite||'')).toLowerCase();
    return toks.every(function(t){ return hay.indexOf(t)>-1; });
  });
  if(state.caseOrder && state.caseOrder.length===list.length){
    list=state.caseOrder.map(function(i){ return list[i]; });
  }
  return list;
}
function clusterOf(id){ var r=null; CCLUST.forEach(function(c){ if(c.id===id) r=c; }); return r; }
function caseKeys(k){ return (String(k.doc).match(/\{\{(.+?)\}\}/g)||[]).length; }
function caseDone(k){
  if(!state.caseRule[k.id]) return false;
  for(var i=0;i<caseKeys(k);i++){ if(!state.caseSeen[k.id+':'+i]) return false; }
  return true;
}
function caseDocHTML(k){
  var n=-1, study=state.caseMode==='study';
  return esc(String(k.doc)).replace(/\{\{(.+?)\}\}/g,function(_,g){
    n++;
    if(study) return '<b class="key">'+g+'</b>';
    var seen=!!state.caseSeen[k.id+':'+n];
    var words=g.split(/\s+/);
    var hint=words.length>4?words.slice(0,2).join(' ')+'…':g.charAt(0)+'…';
    var w=Math.min(300,Math.max(80,g.length*7.6+24));
    return '<span class="blank cblank'+(seen?' shown':'')+'" data-cblank="'+n+'" title="'+(seen?'':esc('Hint: '+hint))+'" style="min-width:'+Math.round(w)+'px">'+(seen?g:'?')+'</span>';
  });
}
function renderCases(){
  if(!CASES.length){ setPane('cases','<div class="empty">Wala pang cases.</div>'); return; }
  var list=caseList(), f=state.caseFilter||'all', study=state.caseMode==='study';
  if(state.caseIdx>=list.length) state.caseIdx=0;
  if(state.caseIdx<0) state.caseIdx=Math.max(0,list.length-1);
  var k=list[state.caseIdx];
  var doneN=list.filter(caseDone).length;

  var h='<div class="topic-head"><div class="kicker">Case deck · one case at a time</div><h2>📎 Cases & Doctrines</h2>'+
        '<p>Isang case lang bawat card. <b>I-recall muna ang doctrine</b>, i-click ang blanks para lumabas ang key terms, tapos <b>Show the rule</b> para makita ang complete rule kasama ang exceptions at qualifications. <b>Next →</b> para sa susunod na case.</p></div>';

  h+='<div class="deckbar"><select id="caseFilter"><option value="all">All clusters ('+CASES.length+')</option>';
  CCLUST.forEach(function(c){
    var n=CASES.filter(function(x){return x.cl===c.id;}).length;
    if(n) h+='<option value="'+c.id+'"'+(f===c.id?' selected':'')+'>'+c.n+'. '+esc(c.t)+' ('+n+')</option>';
  });
  h+='</select>';
  h+='<div class="search cq"><span>🔍</span><input id="caseQuery" type="search" placeholder="Find a case / doctrine…" value="'+esc(state.caseQuery||'')+'"></div>';
  h+='<div class="seg" role="group" aria-label="Mode">'+
     '<button class="'+(!study?'on':'')+'" id="caseModeRecall">🧠 Recall</button>'+
     '<button class="'+(study?'on':'')+'" id="caseModeStudy">📖 Read</button></div>';
  h+='<button class="btn" id="caseShuffle">🔀 Shuffle</button>';
  h+='<button class="btn" id="caseReset">↺ Reset</button>';
  h+='<span class="pill cyan">'+doneN+' / '+list.length+' done</span></div>';

  if(!k){
    h+='<div class="empty" style="margin-top:14px">Wala akong mahanap. Try “privilege”, “condonation”, “eminent domain”.</div>';
    setPane('cases',h); return;
  }
  var c=clusterOf(k.cl)||{n:'',t:'',i:''};
  var showRule=study||!!state.caseRule[k.id];

  h+='<div class="deck"><article class="fcard ccard'+(caseDone(k)?' done':'')+'">';
  h+='<div class="fcard-meta"><span class="pill purple">'+c.i+' '+c.n+' · '+esc(c.t)+'</span>'+
     '<span class="fcard-n">'+(state.caseIdx+1)+' / '+list.length+'</span></div>';
  h+='<div class="ccard-name"><h3>'+esc(k.name)+'</h3>'+(k.cite?'<div class="cite">'+esc(k.cite)+'</div>':'')+'</div>';
  h+='<div><div class="lb-s doc">❝ Doctrine'+(study?'':' — click the blanks')+'</div>'+
     '<div class="doct">'+caseDocHTML(k)+'</div></div>';
  if(showRule){
    h+='<div class="crule"><div class="lb-s rul">◆ The complete rule — with exceptions & qualifications</div>'+
       '<div class="rulebox">'+markKeys(esc(k.rule))+'</div></div>';
  }else{
    h+='<button class="rulecover" id="caseShowRule"><span>◆</span> Show the complete rule <small>(exceptions & qualifications)</small></button>';
  }
  h+='<div class="cbtns">'+
     '<button class="cbtn gold" data-alac="'+k.id+'">🎯 ALAC scaffold</button>'+
     '<button class="cbtn" data-copy="'+k.id+'">📋 Copy doctrine</button>'+
     '</div><div class="ccase-alac" data-alacbody="'+k.id+'"></div>';
  h+='</article></div>';

  h+='<div class="decknav" style="margin-top:14px">'+
     '<button class="btn" id="casePrev">← Prev</button>'+
     '<button class="btn primary" id="caseReveal">'+(study?'Next case →':'Reveal all')+'</button>'+
     '<button class="btn" id="caseNext">Next →</button>'+
     '<select id="caseJump" aria-label="Jump to case">';
  list.forEach(function(x,i){
    h+='<option value="'+i+'"'+(i===state.caseIdx?' selected':'')+'>'+(i+1)+'. '+esc(x.name.length>58?x.name.slice(0,56)+'…':x.name)+'</option>';
  });
  h+='</select><div class="dots">';
  var mx=Math.min(list.length,90), off=list.length>90?Math.max(0,Math.min(state.caseIdx-45,list.length-90)):0;
  for(var i=off;i<off+mx;i++){
    h+='<i class="'+(i===state.caseIdx?'on':'')+(caseDone(list[i])?' see':'')+'"></i>';
  }
  h+='</div></div>';
  h+='<div class="note"><b>Tip:</b> <kbd>←</kbd> <kbd>→</kbd> para lumipat, <kbd>Space</kbd> para i-reveal lahat. Sa exam, ang doctrine ang isusulat mo sa <b>Legal Basis</b>; ang exceptions ang pang-<b>Application</b> kapag may twist ang facts.</div>';
  setPane('cases',h);
}
function caseStep(d){
  var l=caseList(); if(!l.length) return;
  state.caseIdx=(state.caseIdx+d+l.length)%l.length; renderCases();
}
function caseRevealAll(){
  var k=caseList()[state.caseIdx]; if(!k) return;
  for(var i=0;i<caseKeys(k);i++) state.caseSeen[k.id+':'+i]=true;
  state.caseRule[k.id]=true; renderCases();
}

/* ---------- PRACTICE ---------- */
function pracList(){
  if(state.practiceFilter==='all') return PROBS.slice();
  return PROBS.filter(function(p){ return p.topic===state.practiceFilter; });
}
function renderPractice(){
  var list=pracList();
  if(state.order && state.order.length===list.length){
    list = state.order.map(function(i){ return list[i]; });
  }
  var answeredN=0, correctN=0;
  list.forEach(function(p){ var a=answers[p.id]; if(a){answeredN++; if(a===p.ans) correctN++;} });
  var pct = answeredN? Math.round(correctN/answeredN*100):0;

  var h='<div class="topic-head"><div class="kicker">Practice</div><h2>✍️ Practice Sets</h2>'+
        '<p>Same fact patterns from the transcript — pinalitan lang ng A at B. Answer, then read the <b>Legal Basis</b> and the <b>memory aid</b>.</p></div>';

  h+='<div class="pbar"><select id="pracFilter"><option value="all">All topics ('+PROBS.length+')</option>';
  TOPICS.forEach(function(t){
    var n=PROBS.filter(function(p){return p.topic===t.id;}).length;
    if(n) h+='<option value="'+t.id+'"'+(state.practiceFilter===t.id?' selected':'')+'>'+t.n+'. '+esc(t.title.replace(/ —.*/,''))+' ('+n+')</option>';
  });
  h+='</select><button class="btn" id="shuffleBtn">🔀 Shuffle</button><button class="btn" id="resetBtn">↺ Reset score</button></div>';

  h+='<div class="scorebar"><span>Score: <b>'+correctN+'</b> / '+answeredN+'</span>'+
     '<span>Accuracy: <b>'+pct+'%</b></span>'+
     '<div class="progress"><i style="width:'+pct+'%"></i></div>'+
     '<span>'+list.length+' item'+(list.length===1?'':'s')+'</span></div>';

  if(!list.length){ h+='<div class="empty">Wala pang items for this filter.</div>'; }
  h+=list.map(function(p){ return problemCard(p); }).join('');
  setPane('practice',h);
}

function problemCard(p){
  var t=byId(p.topic)||{n:'?',title:''};
  var a=answers[p.id];
  var locked = (a!==undefined && a!==null);
  var h='<div class="qcard" data-q="'+p.id+'">';
  h+='<div class="qmeta"><span class="pill gold">'+esc(t.title.replace(/ —.*/,''))+'</span>'+
     '<span class="pill">'+p.diff+'</span>'+
     arr(p.tags).map(function(x){return '<span class="pill cyan">'+esc(x)+'</span>';}).join('')+'</div>';
  h+='<p class="qstem">'+p.stem+'</p>';
  h+='<p class="qask">'+p.ask+'</p>';
  h+='<div class="opts">';
  p.opts.forEach(function(o,i){
    var cls='opt';
    if(locked){
      if(i===p.ans) cls+=' right';
      else if(i===a) cls+=' wrong';
    }
    h+='<button class="'+cls+'" data-pick="'+p.id+'" data-i="'+i+'"'+(locked?' disabled':'')+'>'+
       '<span class="letter">'+LETTERS[i]+'</span><span>'+o+'</span></button>';
  });
  h+='</div>';
  h+='<div class="qbody'+(locked?'':' hidden')+'" data-body="'+p.id+'">';
  h+=explainHTML(p,a);
  h+='</div></div>';
  return h;
}

function explainHTML(p,a){
  var ok = a===p.ans;
  var h='<div class="verdict '+(ok?'ok':'no')+'">'+(ok?'✅ Tama!':'❌ Mali. Correct answer: '+LETTERS[p.ans]+'.')+'</div>';
  h+='<div class="blk"><div class="blk-l rule-l">◆ Bakit tama ang sagot</div><p>'+p.whyRight+'</p></div>';
  h+='<div class="blk"><div class="blk-l verb-l">❝ Verbatim rule — ito ang isulat mo sa Legal Basis</div><div class="verbatim">'+p.verb+'</div></div>';
  h+='<div class="blk"><div class="blk-l xpn-l">↳ Bakit mali ang iba</div><div class="exc"><ul>'+
     p.whyWrong.map(function(w){return '<li>'+w+'</li>';}).join('')+'</ul></div></div>';
  h+='<div class="blk"><div class="blk-l aid-l">★ Memory aid</div><div class="aid">'+p.aid+'</div></div>';
  h+='<div class="blk"><div class="blk-l">🎯 Sagot sa ALAC format</div><div class="alac">'+
     alacRow('A — Answer','<b>'+esc(p.alac.ans)+'</b>')+
     alacRow('L — Legal Basis',p.alac.L)+
     alacRow('A — Application',p.alac.app)+
     alacRow('C — Conclusion',p.alac.C)+
     '</div></div>';
  h+='<div class="blk"><button class="btn" data-goto="'+p.topic+'">Read the whole topic '+ (byId(p.topic)?byId(p.topic).n:'') +' →</button></div>';
  return h;
}
function alacRow(k,v){ return '<div class="alac-row"><div class="alac-k">'+k+'</div><div class="alac-v">'+(v||'')+'</div></div>'; }

/* ---------- MIND MAP (inline SVG) ---------- */
var PALETTES={
  dark:{txt:'#eaf2fa',cyan:'#63d8f5',gold:'#ffd479',green:'#82e6a0',red:'#ff8b83',purple:'#c9a2ff',pink:'#ffa8d5'},
  light:{txt:'#101820',cyan:'#0b6e8c',gold:'#a9761a',green:'#1c7a45',red:'#b3261e',purple:'#6b3fa0',pink:'#b03a72'}
};
function palette(){
  var t=document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';
  return PALETTES[t];
}
function wrapText(s,max){
  s=String(s);
  var words=s.split(/\s+/), lines=[], cur='';
  for(var i=0;i<words.length;i++){
    var w=words[i];
    if(!cur){ cur=w; continue; }
    if((cur+' '+w).length<=max){ cur+=' '+w; }
    else { lines.push(cur); cur=w; }
  }
  if(cur) lines.push(cur);
  return lines.length?lines:[s];
}
function mindmapSVG(mm){
  if(!mm||!mm.branches) return '<div class="empty">No mind map.</div>';
  var C=palette();
  var W=920, PAD=16;
  var rootX=12, rootW=178;
  var brX=214, brW=196;
  var lfX=440, lfW=W-lfX-PAD-6;
  var leafMax=Math.floor(lfW/6.35);

  var blocks=[], y=PAD;
  mm.branches.forEach(function(b){
    var leaves=arr(b.kids).map(function(k){
      var ls=wrapText(k,leafMax);
      return {t:k,lines:ls,h:ls.length*15+15};
    });
    var lh=leaves.reduce(function(a,l){return a+l.h+6;},0);
    var blockH=Math.max(lh,44);
    blocks.push({b:b,leaves:leaves,y0:y,blockH:blockH});
    y+=blockH+22;
  });
  var H=Math.max(y+PAD,240);
  var rootLines=wrapText(mm.root,20);
  var rootH=rootLines.length*17+38;

  var s='<svg class="mm" viewBox="0 0 '+W+' '+H+'" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mind map">';
  s+='<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">'+
     '<stop offset="0%" stop-color="#ffd479"/><stop offset="100%" stop-color="#ffa8d5"/></linearGradient></defs>';

  var rootCY=H/2;
  blocks.forEach(function(bl){
    var col=C[bl.b.c]||C.cyan;
    var bCY=bl.y0+bl.blockH/2;
    var x1=rootX+rootW, x2=brX;
    s+='<path d="M'+x1+' '+rootCY+' C'+(x1+34)+' '+rootCY+' '+(x2-34)+' '+bCY+' '+x2+' '+bCY+
       '" fill="none" stroke="'+col+'" stroke-opacity="0.55" stroke-width="1.8"/>';
    var ly=bl.y0;
    bl.leaves.forEach(function(L){
      var lCY=ly+L.h/2;
      s+='<path d="M'+(brX+brW)+' '+bCY+' C'+(brX+brW+26)+' '+bCY+' '+(lfX-26)+' '+lCY+' '+lfX+' '+lCY+
         '" fill="none" stroke="'+col+'" stroke-opacity="0.35" stroke-width="1.3"/>';
      s+='<g class="node"><rect x="'+lfX+'" y="'+ly+'" width="'+lfW+'" height="'+L.h+'" rx="9" '+
         'fill="'+col+'" fill-opacity="0.08" stroke="'+col+'" stroke-opacity="0.34" stroke-width="1"/>';
      L.lines.forEach(function(txt,i){
        s+='<text x="'+(lfX+11)+'" y="'+(ly+19+i*15)+'" font-size="11.8" fill="'+C.txt+'">'+esc(txt)+'</text>';
      });
      s+='</g>';
      ly+=L.h+6;
    });
    var bLines=wrapText(bl.b.t,22);
    var bh=Math.max(40,bLines.length*15+16);
    s+='<g class="node"><rect x="'+brX+'" y="'+(bCY-bh/2)+'" width="'+brW+'" height="'+bh+'" rx="10" '+
       'fill="'+col+'" fill-opacity="0.18" stroke="'+col+'" stroke-width="1.4"/>';
    bLines.forEach(function(txt,i){
      s+='<text x="'+(brX+brW/2)+'" y="'+(bCY-bh/2+bLines.length*7.5-2+i*15)+'" font-size="12.2" font-weight="700" text-anchor="middle" fill="'+C.txt+'">'+esc(txt)+'</text>';
    });
    s+='</g>';
  });
  s+='<rect x="'+rootX+'" y="'+(rootCY-rootH/2)+'" width="'+rootW+'" height="'+rootH+'" rx="13" fill="url(#rg)"/>';
  rootLines.forEach(function(txt,i){
    s+='<text x="'+(rootX+rootW/2)+'" y="'+(rootCY-(rootLines.length-1)*8.5+i*17)+'" font-size="13.5" font-weight="800" '+
       'text-anchor="middle" fill="#0a1016">'+esc(txt)+'</text>';
  });
  s+='</svg>';
  return s;
}

/* ---------- VIZ ---------- */
function vizCard(title,icon,body){
  return '<div class="vizcard"><div class="vizcard-hd"><h3>'+icon+' '+title+'</h3></div><div class="vizcard-bd">'+body+'</div></div>';
}
function flowHTML(f){
  if(!f) return '';
  var h='<div class="flow">';
  f.steps.forEach(function(st,i){
    h+='<div class="step '+(st.k==='yes'?'yes':st.k==='no'?'no':'')+'"><div class="n">'+(i+1)+'</div><div>'+
       '<b>'+st.t+'</b><p>'+st.d+'</p></div></div>';
  });
  h+='</div>';
  return '<div class="vizcard"><div class="vizcard-hd"><h3>🔀 '+f.title+'</h3></div><div class="vizcard-bd">'+h+'</div></div>';
}
function tableHTML(tb){
  if(!tb) return '';
  var h='<div class="tblwrap"><table><thead><tr>';
  tb.headers.forEach(function(x){ h+='<th>'+x+'</th>'; });
  h+='</tr></thead><tbody>';
  tb.rows.forEach(function(r){
    h+='<tr>'; r.forEach(function(c){ h+='<td>'+c+'</td>'; }); h+='</tr>';
  });
  h+='</tbody></table></div>';
  return '<div class="vizcard"><div class="vizcard-hd"><h3>📊 '+tb.title+'</h3></div><div class="vizcard-bd">'+h+'</div></div>';
}
function compareHTML(c){
  if(!c) return '';
  var h='<div class="tblwrap"><table><thead><tr><th>'+(c.left||'A')+'</th><th>'+(c.right||'B')+'</th></tr></thead><tbody>';
  var n=Math.max(arr(c.leftItems).length,arr(c.rightItems).length);
  for(var i=0;i<n;i++){
    h+='<tr><td>'+(c.leftItems[i]||'')+'</td><td>'+(c.rightItems[i]||'')+'</td></tr>';
  }
  h+='</tbody></table></div>';
  return '<div class="vizcard"><div class="vizcard-hd"><h3>⚖️ '+c.title+'</h3></div><div class="vizcard-bd">'+h+'</div></div>';
}

function renderViz(){
  var t=byId(state.topic)||TOPICS[0];
  var v=VIZ[t.id]||{};
  var h='<div class="topic-head"><div class="kicker">Visual aids · Topic '+t.n+'</div>';
  h+='<h2>🧠 '+esc(t.title)+'</h2><p>Mind map, decision flowchart, at comparison — para hindi ka na mag-imagine sa exam.</p></div>';
  h+='<div class="vizgrid">';
  if(v.mind) h+=vizCard('Mind Map — '+t.title.replace(/ —.*/,''),'🗺️',mindmapSVG(v.mind));
  if(v.flow) h+=flowHTML(v.flow);
  if(v.table) h+=tableHTML(v.table);
  if(v.compares) arr(v.compares).forEach(function(c){ h+=compareHTML(c); });
  h+='</div>';
  if(!v.mind&&!v.flow&&!v.table&&!v.compares) h+='<div class="empty">Wala pang visual for this topic.</div>';
  h+='<div class="note"><b>Tip:</b> Sa exam, i-draw mo muna ito sa scratch paper bago ka magsulat. Ang mind map = ang skeleton ng ALAC mo.</div>';
  setPane('viz',h);
}

/* ---------- CHEAT ---------- */
function renderCheat(){
  var h='<div class="topic-head"><div class="kicker">Cheat Sheet</div><h2>⚡ Everything, compressed</h2>'+
        '<p>Numbers, one-liners, at case list. Print this one.</p></div>';
  h+='<div class="pbar"><button class="btn" data-cheat="nums">🔢 Numbers ('+(CHEAT.numbers||[]).length+')</button>'+
     '<button class="btn" data-cheat="lines">💬 One-liners ('+(CHEAT.oneLiners||[]).length+')</button>'+
     '<button class="btn" data-cheat="cases">📎 Cases ('+(CHEAT.cases||[]).length+')</button></div>';
  h+='<div id="cheatBody">'+cheatNums()+'</div>';
  setPane('cheat',h);
}
function cheatNums(){
  return '<div class="cheat">'+ (CHEAT.numbers||[]).map(function(x){
    return '<div class="cheat-item"><h4 class="mn">'+esc(x.v)+'</h4><p>'+esc(x.d)+'</p></div>';
  }).join('')+'</div>';
}
function cheatLines(){
  return '<div class="cheat">'+ (CHEAT.oneLiners||[]).map(function(x){
    return '<div class="cheat-item"><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p></div>';
  }).join('')+'</div>';
}
function cheatCases(){
  return '<div class="tblwrap"><table><thead><tr><th style="width:34%">Case</th><th>Rule / Takeaway</th></tr></thead><tbody>'+
    (CHEAT.cases||[]).map(function(c){ return '<tr><td><b>'+esc(c[0])+'</b></td><td>'+esc(c[1])+'</td></tr>'; }).join('')+
    '</tbody></table></div>';
}

/* ---------- ALAC ---------- */
function renderAlac(){
  var A=ALAC;
  var h='<div class="topic-head"><div class="kicker">Exam technique</div><h2>🎯 ALAC — kung paano magsulat</h2>'+
        '<p>'+(A.intro||'')+'</p></div>';
  h+='<div class="vizgrid">';
  h+='<div class="vizcard"><div class="vizcard-hd"><h3>🧩 The four blocks</h3></div><div class="vizcard-bd">'+
     '<div class="flow">'+(A.hints||[]).map(function(x,i){
        return '<div class="step"><div class="n">'+'ALAC'[i]+'</div><div><b>'+x.t+'</b><p>'+x.d+'</p></div></div>';
     }).join('')+'</div></div></div>';
  h+='<div class="vizcard"><div class="vizcard-hd"><h3>📐 Template per question type</h3></div><div class="vizcard-bd">'+
     '<div class="flow">'+(A.structure||[]).map(function(x,i){
        return '<div class="step"><div class="n">'+(i+1)+'</div><div><b>'+x.t+'</b><p>'+x.d+'</p></div></div>';
     }).join('')+'</div></div></div>';
  h+='<div class="vizcard"><div class="vizcard-hd"><h3>⚠️ Traps — bawal itong gawin</h3></div><div class="vizcard-bd">'+
     '<div class="exc"><ul>'+(A.traps||[]).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div></div></div>';
  h+='<div class="vizcard"><div class="vizcard-hd"><h3>✍️ Sample ALAC — toro na sagot</h3></div><div class="vizcard-bd">'+
     sampleALAC()+'</div></div>';
  h+='</div>';
  setPane('alac',h);
}
function sampleALAC(){
  return '<div class="alac">'+
    alacRow('Question','<i>A was given an ad interim appointment as Secretary of Health on October 1, during the recess. Congress held a special session from October 15 to 20; the Commission on Appointments did not act. Congress went on recess. What is the status of the appointment?</i>')+
    alacRow('A','<b>No. The appointment lapsed upon the adjournment of the special session on October 20.</b>')+
    alacRow('L','Article VII, Section 16(2) provides that an ad interim appointment “shall be effective until disapproval by the Commission on Appointments or until the next adjournment of the Congress.” Jurisprudence holds that “next adjournment” may refer to the adjournment of the next <b>regular</b> session or of an <b>intervening special</b> session, because the Commission on Appointments is constituted and available to act during either.')+
    alacRow('A','Here, the appointment was made during the recess. A special session intervened and the Commission on Appointments was alive during that period. It did not act on the appointment. When the special session adjourned on October 20, the appointment was bypassed by operation of the Constitution.')+
    alacRow('C','The appointment lapsed. A may be reappointed, but must first be confirmed by the Commission on Appointments in a subsequent session.')+
    '</div>';
}

/* ---------- EVENTS ---------- */
document.addEventListener('click',function(e){
  var el=e.target.closest?e.target.closest('[data-tab],[data-topic],[data-rule],[data-pick],[data-goto],[data-mast],[data-cheat],[data-blank],[data-cblank],[data-alac],[data-copy],[data-deckcase],[id]'):null;
  if(!el) return;

  if(el.matches('[data-tab]')){ go(el.getAttribute('data-tab')); return; }

  if(el.matches('[data-topic]') && el.classList.contains('side-item')){
    state.topic=el.getAttribute('data-topic');
    if(state.tab==='viz') renderViz();
    else if(state.tab==='practice'){ state.practiceFilter=state.topic; state.order=null; renderPractice(); }
    else { renderLearn(); go('learn'); }
    renderSide();
    return;
  }
  if(el.id==='pracTopicBtn'){
    state.practiceFilter=el.getAttribute('data-topic'); state.order=null;
    renderPractice(); go('practice');
    return;
  }
  if(el.id==='deckTopicBtn'){
    state.deckTopic=el.getAttribute('data-topic'); state.deckOrder=null; state.deckIdx=0;
    renderDeck(); go('deck');
    return;
  }
  if(el.id==='vizTopicBtn'){
    state.topic=el.getAttribute('data-topic'); renderViz(); go('viz');
    return;
  }
  if(el.matches('[data-goto]')){
    state.topic=el.getAttribute('data-goto');
    renderLearn(); go('learn'); renderSide();
    return;
  }

  var hd=e.target.closest?e.target.closest('.rule-hd'):null;
  if(hd && hd.parentNode && hd.parentNode.classList.contains('rule')){
    if(hd.style.cursor!=='default') hd.parentNode.classList.toggle('open');
    return;
  }



  if(el.matches('[data-alac]')){
    var kid=el.getAttribute('data-alac');
    var body=document.querySelector('[data-alacbody="'+kid+'"]');
    if(body){
      if(!body.getAttribute('data-built')){
        var kk=null; CASES.forEach(function(x){ if(x.id===kid) kk=x; });
        body.innerHTML=kk?alacScaffold(kk):'';
        body.setAttribute('data-built','1');
      }
      body.classList.toggle('on');
    }
    return;
  }
  if(el.matches('[data-copy]')){
    var cid=el.getAttribute('data-copy'), kc=null;
    CASES.forEach(function(x){ if(x.id===cid) kc=x; });
    if(kc){
      var txt='“'+stripKeys(kc.doc)+'” — '+kc.name+(kc.cite?' ('+kc.cite+')':'');
      try{ navigator.clipboard.writeText(txt); }catch(err){}
      var old=el.textContent; el.textContent='✓ Copied';
      setTimeout(function(){ el.textContent=old; },1400);
    }
    return;
  }
  if(el.matches('[data-deckcase]')){
    state.deckTopic='all'; state.deckOrder=null; state.deckIdx=0;
    var target=el.getAttribute('data-deckcase');
    var pos=-1;
    DECK.forEach(function(c,i){ if(pos<0 && c.caseId===target) pos=i; });
    if(pos<0){ var first=DECK.filter(function(c){return c.caseId===target;}).length; }
    if(pos>=0) state.deckIdx=pos;
    renderDeck(); go('deck');
    return;
  }

  if(el.matches('[data-cblank]')){
    var kb=caseList()[state.caseIdx]; if(!kb) return;
    state.caseSeen[kb.id+':'+el.getAttribute('data-cblank')]=true; renderCases(); return;
  }
  if(el.id==='caseNext'){ caseStep(1); return; }
  if(el.id==='casePrev'){ caseStep(-1); return; }
  if(el.id==='caseReveal'){ if(state.caseMode==='study') caseStep(1); else caseRevealAll(); return; }
  if(el.id==='caseShowRule'){ var kr=caseList()[state.caseIdx]; if(kr){ state.caseRule[kr.id]=true; renderCases(); } return; }
  if(el.id==='caseModeRecall'){ state.caseMode='recall'; renderCases(); return; }
  if(el.id==='caseModeStudy'){ state.caseMode='study'; renderCases(); return; }
  if(el.id==='caseShuffle'){
    state.caseOrder=null;
    var n5=caseList().length, idx5=[]; for(var a5=0;a5<n5;a5++) idx5.push(a5);
    for(var z5=n5-1;z5>0;z5--){ var j5=Math.floor(Math.random()*(z5+1)); var t5=idx5[z5]; idx5[z5]=idx5[j5]; idx5[j5]=t5; }
    state.caseOrder=idx5; state.caseIdx=0; renderCases(); return;
  }
  if(el.id==='caseReset'){ state.caseSeen={}; state.caseRule={}; state.caseOrder=null; state.caseIdx=0; renderCases(); return; }

  if(el.matches('[data-blank]')){
    var cardList=deckCards();
    var cur=cardList[state.deckIdx]; if(!cur) return;
    var bi=parseInt(el.getAttribute('data-blank'),10);
    state.deckSeen[cur.id+':'+bi]=true;
    renderDeck();
    return;
  }
  if(el.id==='deckNext'){ var l1=deckCards(); state.deckIdx=(state.deckIdx+1)%l1.length; renderDeck(); return; }
  if(el.id==='deckPrev'){ var l2=deckCards(); state.deckIdx=(state.deckIdx-1+l2.length)%l2.length; renderDeck(); return; }
  if(el.id==='deckReveal'){
    var l3=deckCards(), c3=l3[state.deckIdx];
    if(c3){ c3.a.forEach(function(_,i){ state.deckSeen[c3.id+':'+i]=true; }); }
    renderDeck(); return;
  }
  if(el.id==='deckShuffle'){
    var l4=deckCards(), idx4=l4.map(function(_,i){return i;});
    for(var z=idx4.length-1;z>0;z--){ var j4=Math.floor(Math.random()*(z+1)); var t4=idx4[z]; idx4[z]=idx4[j4]; idx4[j4]=t4; }
    state.deckOrder=idx4; state.deckIdx=0; renderDeck(); return;
  }
  if(el.id==='deckReset'){ state.deckSeen={}; state.deckIdx=0; renderDeck(); return; }

  if(el.matches('[data-pick]')){
    var pid=el.getAttribute('data-pick'), i=parseInt(el.getAttribute('data-i'),10);
    if(answers[pid]!==undefined) return;
    answers[pid]=i; LS.set('poli.answers',answers);
    var card=el.closest('.qcard');
    var p=null; PROBS.forEach(function(x){ if(x.id===pid) p=x; });
    if(p&&card){
      var btns=card.querySelectorAll('[data-pick]');
      for(var k=0;k<btns.length;k++){
        var bi=parseInt(btns[k].getAttribute('data-i'),10);
        btns[k].disabled=true;
        if(bi===p.ans) btns[k].classList.add('right');
        else if(bi===i) btns[k].classList.add('wrong');
      }
      var body=card.querySelector('[data-body]');
      if(body){ body.innerHTML=explainHTML(p,i); body.classList.remove('hidden'); }
      // update scorebar
      var list=pracList();
      var an=0,cn=0;
      list.forEach(function(q){ var a=answers[q.id]; if(a!==undefined){an++; if(a===q.ans) cn++;} });
      var sb=document.querySelector('.scorebar');
      if(sb){
        var pct=an?Math.round(cn/an*100):0;
        sb.innerHTML='<span>Score: <b>'+cn+'</b> / '+an+'</span><span>Accuracy: <b>'+pct+'%</b></span>'+
          '<div class="progress"><i style="width:'+pct+'%"></i></div><span>'+list.length+' item'+(list.length===1?'':'s')+'</span>';
      }
    }
    return;
  }

  if(el.matches('[data-cheat]')){
    var w=el.getAttribute('data-cheat');
    document.getElementById('cheatBody').innerHTML = w==='lines'?cheatLines():w==='cases'?cheatCases():cheatNums();
    return;
  }

  if(el.id==='shuffleBtn'){
    var l=pracList(), idx=l.map(function(_,i){return i;});
    for(var i=idx.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tmp=idx[i]; idx[i]=idx[j]; idx[j]=tmp; }
    state.order=idx; renderPractice(); return;
  }
  if(el.id==='resetBtn'){
    answers={}; LS.set('poli.answers',answers); renderPractice(); return;
  }
  if(el.id==='themeBtn'){
    applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');
    if(state.tab==='viz') renderViz();
    return;
  }
});

document.addEventListener('change',function(e){
  var t=e.target;
  if(t.matches('[data-mast]')){
    var id=t.getAttribute('data-mast');
    if(t.checked) mastery[id]=true; else delete mastery[id];
    LS.set('poli.mastery',mastery);
    renderSide();
    return;
  }
  if(t.id==='pracFilter'){ state.practiceFilter=t.value; state.order=null; renderPractice(); return; }
  if(t.id==='deckKind'){ state.deckKind=t.value; state.deckOrder=null; state.deckIdx=0; renderDeck(); return; }
  if(t.id==='caseFilter'){ state.caseFilter=t.value; state.caseOrder=null; state.caseIdx=0; renderCases(); return; }
  if(t.id==='caseJump'){ state.caseIdx=parseInt(t.value,10)||0; renderCases(); return; }
  if(t.id==='deckTopic'){ state.deckTopic=t.value; state.deckOrder=null; state.deckIdx=0; renderDeck(); return; }
});

var searchTimer=null, searchTimer2=null;
document.addEventListener('input',function(e){
  if(e.target.id==='caseQuery'){
    state.caseQuery=e.target.value; state.caseOrder=null; state.caseIdx=0;
    clearTimeout(searchTimer2);
    searchTimer2=setTimeout(function(){
      renderCases();
      var box=document.getElementById('caseQuery');
      if(box){ box.focus(); box.setSelectionRange(box.value.length,box.value.length); }
    },200);
    return;
  }
  if(e.target.id==='searchInput'){
    clearTimeout(searchTimer);
    var v=e.target.value;
    searchTimer=setTimeout(function(){
      if(state.tab!=='learn') go('learn');
      doSearch(v);
    },160);
  }
});

document.addEventListener('keydown',function(e){
  if(state.tab==='deck' && document.activeElement.tagName!=='INPUT' && document.activeElement.tagName!=='SELECT'){
    if(e.key==='ArrowRight'){ var dl=deckCards(); state.deckIdx=(state.deckIdx+1)%dl.length; renderDeck(); e.preventDefault(); return; }
    if(e.key==='ArrowLeft'){ var dl2=deckCards(); state.deckIdx=(state.deckIdx-1+dl2.length)%dl2.length; renderDeck(); e.preventDefault(); return; }
    if(e.key===' '){ var cc=deckCards()[state.deckIdx]; if(cc){ cc.a.forEach(function(_,i){ state.deckSeen[cc.id+':'+i]=true; }); renderDeck(); } e.preventDefault(); return; }
  }
  if(state.tab==='cases' && document.activeElement.tagName!=='INPUT' && document.activeElement.tagName!=='SELECT'){
    if(e.key==='ArrowRight'){ caseStep(1); e.preventDefault(); return; }
    if(e.key==='ArrowLeft'){ caseStep(-1); e.preventDefault(); return; }
    if(e.key===' '){ caseRevealAll(); e.preventDefault(); return; }
  }
  if(e.key==='/' && document.activeElement.id!=='searchInput'){ e.preventDefault(); document.getElementById('searchInput').focus(); }
  if(e.key==='Escape'){ var si=document.getElementById('searchInput'); if(document.activeElement===si){ si.value=''; si.blur(); renderLearn(); } }
});

/* ---------- BOOT ---------- */
(function(){
  var st=document.getElementById('stats');
  if(st) st.textContent = TOPICS.length+' topics · '+
    TOPICS.reduce(function(a,t){return a+t.rules.length;},0)+' rules · '+
    PROBS.length+' practice items · '+DECK.length+' flashcards · '+CASES.length+' cases · '+Object.keys(VIZ).length+' mind maps';
})();
renderTabs();
renderSide();
renderLearn();
renderDeck();
renderCases();
renderPractice();
renderViz();
renderCheat();
renderAlac();
go('learn');
})();
