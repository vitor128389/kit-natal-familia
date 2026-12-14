(function(){
'use strict';
var HASH_LIB='liberar-natal-N4T7', CODIGO='NOITEFELIZ';
var HASH_REV='liberar-reveillon-R26V', CODIGO_REV='FELIZ2027';
var LINK_REV='https://pay.wiapy.com/Tqu-OxlUHD', PRECO_REV='12,90', PRECO_REV_DE='19,90';
var LINK_COMPLETO='https://pay.wiapy.com/IQisX0DQ4';
var KEY='knf_app_v1';
var tela=document.getElementById('tela'), pr=document.getElementById('print');

/* ---------- estado ---------- */
var S={lib:false,rev:false,vol:true,teams:[{n:'Renas',ic:'🦌',p:0},{n:'Duendes',ic:'🧝',p:0},{n:'Bonecos',ic:'⛄',p:0}],nomes:''};
try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv)for(var k in sv)S[k]=sv[k];}catch(e){}
function salva(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function libera(){S.lib=true;salva();}
function liberaRev(){S.rev=true;salva();}
function checaHash(){var h=location.hash,ok=false;if(h.indexOf(HASH_LIB)>-1){libera();ok=true;}if(h.indexOf(HASH_REV)>-1){liberaRev();ok=true;}if(ok)history.replaceState(null,'',location.pathname);return ok;}
checaHash();
window.addEventListener('hashchange',function(){if(checaHash())go('home',true);});

/* ---------- utilidades ---------- */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function emb(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},2200);}
var AC=null;
function som(f,dur,tipo,vol){if(!S.vol)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=tipo||'sine';o.frequency.value=f;g.gain.setValueAtTime(vol||.25,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(dur||.4));o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(dur||.4));}catch(e){}}
function ding(){som(1046,.5);setTimeout(function(){som(1318,.7);},120);}
function buzina(){som(196,.8,'square',.15);}
function tic(){som(880,.06,'square',.06);}
function fala(t){if(!S.vol||!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=.95;speechSynthesis.speak(u);}catch(e){}}

var timers=[];
function limpa(){timers.forEach(function(t){clearInterval(t);clearTimeout(t);});timers=[];if(window.speechSynthesis)try{speechSynthesis.cancel();}catch(e){}}
function cron(seg,el,fim){var r=seg;el.textContent=r+'s';el.classList.remove('fim');var t=setInterval(function(){r--;el.textContent=r+'s';if(r<=5&&r>0)tic();if(r<=0){clearInterval(t);el.textContent='Tempo!';el.classList.add('fim');buzina();fim&&fim();}},1000);timers.push(t);return t;}

/* ---------- layout ---------- */
function topo(tit){
  return '<div class="top"><h1>'+tit+'</h1><button class="vol" id="bVol">'+(S.vol?'🔊':'🔇')+'</button><button class="tv" id="bTv">📺 TV</button></div><div class="faixa"></div>';
}
function liga(){
  var v=$('#bVol');if(v)v.onclick=function(){S.vol=!S.vol;salva();v.textContent=S.vol?'🔊':'🔇';};
  var t=$('#bTv');if(t)t.onclick=modoTV;
  var b=$('#bVoltar');if(b)b.onclick=function(){history.back();};
}
function modoTV(){
  var on=!document.body.classList.contains('tvmode');
  document.body.classList.toggle('tvmode',on);
  try{if(on&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();else if(!on&&document.fullscreenElement)document.exitFullscreen();}catch(e){}
  toast(on?'Modo TV ligado: espelhe a tela na TV':'Modo TV desligado');
}
function volta(){return '<button class="voltar" id="bVoltar">← Voltar</button>';}
function pontosEquipes(){
  return '<div class="pts">'+S.teams.map(function(t,i){return '<button data-pt="'+i+'">+1 '+t.ic+' '+esc(t.n)+'</button>';}).join('')+'</div>';
}
function ligaPontos(){$$('[data-pt]').forEach(function(b){b.onclick=function(){var t=S.teams[+b.dataset.pt];t.p++;salva();ding();toast('+1 ponto para '+t.n+' ('+t.p+')');};});}

/* ---------- roteador ---------- */
var VIEWS={};
var REV_V={rev_conta:1,rev_quiz:1,rev_vd:1,rev_prov:1};
var LIVRES={home:1,bloqNatal:1,bloqRev:1};
function go(v,sub){limpa();window.scrollTo(0,0);
  if(!S.lib&&!S.rev){trava();return;}
  if(!LIVRES[v]){if(REV_V[v]&&!S.rev)v='bloqRev';else if(!REV_V[v]&&!S.lib)v='bloqNatal';}
  if(!sub&&v!=='home')history.pushState({v:v},'','');
  (VIEWS[v]||VIEWS.home)();liga();
}
window.addEventListener('popstate',function(e){go((e.state&&e.state.v)||'home',true);});

/* ---------- trava ---------- */
function trava(){
  tela.innerHTML=topo('App Noite de Natal')+'<main><div class="trava"><div class="palco"><div style="font-size:56px">🎄🔒</div><h3>Exclusivo do Kit Completo</h3><p class="sub" style="margin-top:8px">O App Noite de Natal faz parte do <b>Kit Natal em Família Completo</b>. Se você já comprou, abra pelo link que chegou no seu e-mail/WhatsApp ou digite o código de acesso.</p></div>'+
  '<div class="box"><h4>Já comprei o Completo</h4><input id="cod" placeholder="Código de acesso" autocomplete="off"><div class="err" id="err"></div><button class="btn g" id="bCod">Liberar meu app</button></div>'+
  '<div class="box"><h4>Ainda não tenho o Completo</h4><p>Leve o app + todos os bônus do Kit Completo.</p><a class="btn" style="text-decoration:none;margin-top:10px" href="'+LINK_COMPLETO+'">Quero o Kit Completo</a></div></div></main>';
  liga();
  $('#bCod').onclick=function(){var c=$('#cod').value.trim().toUpperCase().replace(/\s/g,'');if(c===CODIGO||c===CODIGO_REV){if(c===CODIGO)libera();else liberaRev();ding();go('home',true);}else{$('#err').textContent='Código inválido. Confira o código que chegou junto com seu kit.';}};
}

/* ---------- home ---------- */
VIEWS.home=function(){
  var jogos=[['bingo','🔔','Bingo de Natal','Sorteio com voz'],['quiz','❓','Quiz na TV','Perguntas e respostas'],['mimica','🎭','Mímica','Palavra + cronômetro'],['emojis','🎬','Filmes em emojis','Adivinhe o filme'],
    ['roleta','🎡','Roleta de prendas','Quem perde paga'],['amigo','🎁','Amigo secreto','Sorteio no celular'],['memoria','🧠','Jogo da memória','Para as crianças'],['dado','🎲','Dado de Natal','Troca de presentes'],
    ['placar','🏆','Placar da família','Pontos por equipe']];
  tela.innerHTML=topo('App Noite de Natal')+'<main>'+
  '<div class="hero"><h2>A noite de Natal começa aqui</h2><p>Escolha um jogo, espelhe na TV se quiser e chame a família.</p></div>'+
  '<div class="sec-t">🎮 Jogar na tela</div><div class="grid">'+jogos.map(function(j){return '<button class="card'+(S.lib?'':' lock')+'" data-v="'+j[0]+'"><div class="ic">'+j[1]+'</div><b>'+j[2]+'</b><small>'+j[3]+'</small></button>';}).join('')+'</div>'+
  '<div class="sec-t">🖨️ Para imprimir</div><div class="grid"><button class="card pr'+(S.lib?'':' lock')+'" data-v="imprimir"><div class="ic">🖨️</div><b>Jogos para imprimir</b><small>Cada jogo separado, em A4</small></button></div>'+
  '<div class="sec-t rev">🎆 Réveillon em Família'+(S.rev?'':' <span class="cad">🔒 Bloqueado</span>')+'</div>'+
  (S.rev?'':'<button class="revban" data-v="bloqRev"><span class="ic">🥂</span><span><b>Libere os jogos da virada</b><small>Contagem regressiva, quiz do Ano Novo e mais · R$ '+PRECO_REV+'</small></span><span class="go">Liberar →</span></button>')+
  '<div class="grid">'+[['rev_conta','⏳','Contagem da virada','Até a meia-noite'],['rev_quiz','🌍','Quiz do Ano Novo','Pelo mundo'],['rev_vd','🎲','Verdade ou desafio','Da virada'],['rev_prov','🤔','Quem é mais provável?','Em 2027']].map(function(j){return '<button class="card rv'+(S.rev?'':' lock')+'" data-v="'+j[0]+'"><div class="ic">'+j[1]+'</div><b>'+j[2]+'</b><small>'+j[3]+'</small></button>';}).join('')+'</div>'+
  '<div class="box"><h4>📺 Como jogar na TV</h4><p>No celular, use "Espelhar tela" / "Transmitir" para a sua Smart TV ou Chromecast, e toque em <b>📺 TV</b> para deixar tudo grande. No computador, ligue o cabo HDMI na TV.</p></div>'+
  '</main>';
  $$('[data-v]').forEach(function(b){b.onclick=function(){go(b.dataset.v);};});
};

/* ---------- bingo ---------- */
var B={s:[],auto:null};
VIEWS.bingo=function(){
  tela.innerHTML=topo('Bingo de Natal')+'<main>'+volta()+'<div class="palco"><h3>Sorteador do Bingo</h3><div class="sub">Use as cartelas de Imprimir → Cartelas de Bingo</div>'+
  '<div class="grande" id="fg">🎄</div><div class="nome" id="fn">Toque em sortear</div><div class="cont" id="fc"></div>'+
  '<div class="linha"><button class="btn" id="bS">🔔 Sortear</button><button class="btn w" id="bA">▶ Automático</button><button class="btn w s" id="bN">Novo jogo</button></div><div class="hist" id="fh"></div></div></main>';
  function pinta(){var u=B.s[B.s.length-1];if(u!==undefined){$('#fg').textContent=FIGURAS[u][0];$('#fn').textContent=FIGURAS[u][1];}
    $('#fc').textContent=B.s.length+' de '+FIGURAS.length+' sorteadas';$('#fh').innerHTML=B.s.slice().reverse().map(function(i){return '<span title="'+FIGURAS[i][1]+'">'+FIGURAS[i][0]+'</span>';}).join('');}
  function sorteia(){var res=[];for(var i=0;i<FIGURAS.length;i++)if(B.s.indexOf(i)<0)res.push(i);
    if(!res.length){$('#fn').textContent='Todas sorteadas!';para();return;}
    var g=$('#fg');var n=0;var t=setInterval(function(){g.textContent=FIGURAS[Math.floor(Math.random()*FIGURAS.length)][0];tic();if(++n>10){clearInterval(t);B.s.push(res[Math.floor(Math.random()*res.length)]);pinta();ding();fala(FIGURAS[B.s[B.s.length-1]][1]);}},70);timers.push(t);}
  function para(){if(B.auto){clearInterval(B.auto);B.auto=null;}var a=$('#bA');if(a)a.textContent='▶ Automático';}
  $('#bS').onclick=sorteia;
  $('#bA').onclick=function(){if(B.auto){para();return;}sorteia();B.auto=setInterval(sorteia,8000);timers.push(B.auto);this.textContent='⏸ Pausar';};
  $('#bN').onclick=function(){if(B.s.length&&!confirmar('Começar um novo jogo?'))return;para();B.s=[];$('#fg').textContent='🎄';$('#fn').textContent='Toque em sortear';pinta();};
  pinta();if(!B.s.length)$('#fn').textContent='Toque em sortear';
};
function confirmar(t){return window.confirm(t);}

/* ---------- quiz ---------- */
var Q={ord:null,i:0};
VIEWS.quiz=function(){
  if(!Q.ord)Q.ord=emb(QUIZ.map(function(_,i){return i;}));
  var q=QUIZ[Q.ord[Q.i%Q.ord.length]];
  tela.innerHTML=topo('Quiz de Natal')+'<main>'+volta()+'<div class="palco"><div class="sub">Pergunta '+(Q.i%Q.ord.length+1)+' de '+Q.ord.length+'</div><div class="timer" id="qt">20s</div>'+
  '<div class="perg">'+esc(q[0])+'</div><div class="ops">'+q[1].map(function(o,k){return '<div class="op" data-k="'+k+'"><i>'+'ABC'[k]+'</i>'+esc(o)+'</div>';}).join('')+'</div>'+
  '<div class="linha"><button class="btn" id="qR">Revelar resposta</button><button class="btn w" id="qP">Próxima →</button></div><div id="qpts"></div></div></main>';
  function revela(){limpa();$$('.op').forEach(function(o){o.classList.add(+o.dataset.k===q[2]?'ok':'no');});ding();$('#qpts').innerHTML='<div class="sub" style="margin-top:10px">Quem acertou?</div>'+pontosEquipes();ligaPontos();}
  cron(20,$('#qt'),revela);
  $('#qR').onclick=revela;$('#qP').onclick=function(){Q.i++;go('quiz',true);};
};

/* ---------- mímica ---------- */
var M={ord:null,i:0};
VIEWS.mimica=function(){
  if(!M.ord)M.ord=emb(MIMICA);
  var w=M.ord[M.i%M.ord.length];
  tela.innerHTML=topo('Mímica de Natal')+'<main>'+volta()+'<div class="palco"><h3>Mímica</h3><div class="sub">Só quem vai imitar olha a palavra. Sem falar e sem apontar!</div>'+
  '<div class="carta oculta" id="mc">👀 Toque para ver a palavra</div><div class="timer" id="mt">60s</div>'+
  '<div class="linha"><button class="btn g" id="mI">▶ Começar 60s</button><button class="btn w" id="mP">Próxima palavra →</button></div><div class="sub" style="margin-top:10px">Quem acertou?</div>'+pontosEquipes()+'</div></main>';
  ligaPontos();
  var vis=false;$('#mc').onclick=function(){vis=!vis;this.classList.toggle('oculta',!vis);this.textContent=vis?w:'👀 Toque para ver a palavra';};
  $('#mI').onclick=function(){limpa();var c=$('#mc');vis=false;c.classList.add('oculta');c.textContent='🤫 Valendo! Imite sem falar';cron(60,$('#mt'));};
  $('#mP').onclick=function(){M.i++;go('mimica',true);};
};

/* ---------- emojis ---------- */
var E={ord:null,i:0};
VIEWS.emojis=function(){
  if(!E.ord)E.ord=emb(EMOJIS);
  var e=E.ord[E.i%E.ord.length];
  tela.innerHTML=topo('Filmes em Emojis')+'<main>'+volta()+'<div class="palco"><div class="sub">Filme '+(E.i%E.ord.length+1)+' de '+E.ord.length+' · Qual é o filme de Natal?</div><div class="timer" id="et">30s</div>'+
  '<div class="grande" style="font-size:clamp(60px,15vw,160px);letter-spacing:.05em">'+e[0]+'</div><div class="nome" id="er" style="min-height:1.2em"></div>'+
  '<div class="linha"><button class="btn" id="eR">Revelar filme</button><button class="btn w" id="eP">Próximo →</button></div><div id="epts"></div></div></main>';
  function revela(){limpa();$('#er').textContent=e[1];ding();$('#epts').innerHTML='<div class="sub" style="margin-top:10px">Quem acertou?</div>'+pontosEquipes();ligaPontos();}
  cron(30,$('#et'),revela);
  $('#eR').onclick=revela;$('#eP').onclick=function(){E.i++;go('emojis',true);};
};

/* ---------- roleta ---------- */
var R={a:0};
VIEWS.roleta=function(){
  tela.innerHTML=topo('Roleta de Prendas')+'<main>'+volta()+'<div class="palco"><h3>Roleta de Prendas</h3><div class="sub">Perdeu no jogo? Gire a roleta e pague a prenda!</div>'+
  '<div class="roda"><div class="seta"></div><canvas id="rc" width="900" height="900"></canvas></div><div class="res" id="rr"></div><button class="btn" id="rG">🎡 Girar</button></div></main>';
  var c=$('#rc'),x=c.getContext('2d'),n=PRENDAS.length,seg=2*Math.PI/n,cores=['#c8102e','#1d5a36','#ffd23f','#ffffff'];
  function desenha(a){x.clearRect(0,0,900,900);x.save();x.translate(450,450);x.rotate(a);
    for(var i=0;i<n;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,440,i*seg,(i+1)*seg);x.closePath();x.fillStyle=cores[i%4];x.fill();x.strokeStyle='#fff';x.lineWidth=4;x.stroke();
      x.save();x.rotate(i*seg+seg/2);x.textAlign='right';x.fillStyle=(i%4>=2)?'#8c000e':'#fff';x.font='800 25px Montserrat, sans-serif';
      var t=PRENDAS[i];if(t.length>24){var p=t.lastIndexOf(' ',24);x.fillText(t.slice(0,p),420,-6);x.fillText(t.slice(p+1),420,24);}else x.fillText(t,420,9);x.restore();}
    x.beginPath();x.arc(0,0,58,0,2*Math.PI);x.fillStyle='#fff';x.fill();x.font='64px serif';x.textAlign='center';x.fillText('🎅',0,22);x.restore();}
  desenha(R.a);
  $('#rG').onclick=function(){var b=this;b.disabled=true;$('#rr').textContent='';var ini=R.a,alvo=ini+Math.PI*2*(5+Math.random()*3),t0=performance.now(),D=4200,ult=0;
    (function anim(t){var p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);R.a=ini+(alvo-ini)*e;desenha(R.a);var s=Math.floor(R.a/seg);if(s!==ult){ult=s;tic();}
      if(p<1)requestAnimationFrame(anim);else{var ang=((-Math.PI/2-R.a)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);var i=Math.floor(ang/seg)%n;$('#rr').textContent=PRENDAS[i];ding();fala(PRENDAS[i]);b.disabled=false;}})(t0);};
};

/* ---------- amigo secreto ---------- */
var A={par:null,i:0,ver:false};
VIEWS.amigo=function(){
  if(!A.par){
    tela.innerHTML=topo('Amigo Secreto')+'<main>'+volta()+'<div class="palco"><h3>Sorteio do Amigo Secreto</h3><div class="sub">Digite um nome por linha. Ninguém tira a si mesmo, e cada um vê só o seu.</div></div>'+
    '<div class="box"><textarea id="an" placeholder="Ana&#10;Bruno&#10;Vó Maria&#10;Tio João">'+esc(S.nomes||'')+'</textarea><div class="err" id="ae"></div><button class="btn g" id="aS">🎁 Sortear</button> <button class="btn w s" id="aP">🖨️ Imprimir cartões com os nomes</button></div></main>';
    $('#aS').onclick=function(){var ns=lerNomes();if(ns.length<3){$('#ae').textContent='Coloque pelo menos 3 nomes.';return;}
      var d;do{d=emb(ns);}while(d.some(function(v,i){return v===ns[i];}));A.par=ns.map(function(v,i){return [v,d[i]];});A.i=0;A.ver=false;go('amigo',true);};
    $('#aP').onclick=function(){var ns=lerNomes();if(!ns.length){$('#ae').textContent='Digite os nomes primeiro.';return;}imprime(pgAmigo(ns));};
    return;
  }
  var p=A.par[A.i];
  var corpo;
  if(A.i>=A.par.length)corpo='<div class="segredo"><div style="font-size:50px">🎉</div><div class="nm">Todos já viram!</div><p>Agora é só comprar o presente. Bom amigo secreto!</p></div><button class="btn" id="aN">Fazer novo sorteio</button>';
  else if(!A.ver)corpo='<div class="segredo"><div style="font-size:50px">📱</div><p>Passe o celular para</p><div class="nm">'+esc(p[0])+'</div><p style="font-size:13px;color:#6d5b4d;margin-top:6px">Os outros não podem olhar!</p></div><button class="btn g" id="aV">Sou '+esc(p[0])+', ver meu amigo</button>';
  else corpo='<div class="segredo"><p>'+esc(p[0])+', você tirou:</p><div class="nm" style="color:#c8102e;font-size:44px">'+esc(p[1])+'</div><div style="font-size:40px">🤫</div></div><button class="btn" id="aE">Já vi! Esconder e passar</button>';
  tela.innerHTML=topo('Amigo Secreto')+'<main>'+volta()+'<div class="palco"><div class="sub">'+Math.min(A.i+1,A.par.length)+' de '+A.par.length+'</div>'+corpo+'</div></main>';
  if($('#aV'))$('#aV').onclick=function(){A.ver=true;go('amigo',true);};
  if($('#aE'))$('#aE').onclick=function(){A.ver=false;A.i++;go('amigo',true);};
  if($('#aN'))$('#aN').onclick=function(){A.par=null;go('amigo',true);};
};
function lerNomes(){var t=$('#an').value;S.nomes=t;salva();var v=[];t.split('\n').forEach(function(l){l=l.trim();if(l&&v.indexOf(l)<0)v.push(l);});return v;}

/* ---------- memória ---------- */
VIEWS.memoria=function(){
  var fs=emb(FIGURAS).slice(0,8).map(function(f){return f[0];}),cs=emb(fs.concat(fs)),ab=[],ok=0,jog=0,trava=false;
  tela.innerHTML=topo('Jogo da Memória')+'<main>'+volta()+'<div class="palco"><h3>Jogo da Memória</h3><div class="sub" id="ms">Ache os pares! Jogadas: 0</div><div class="mem">'+cs.map(function(c,i){return '<button class="mc" data-i="'+i+'">'+c+'</button>';}).join('')+'</div><button class="btn w s" id="mN">Embaralhar de novo</button></div></main>';
  $$('.mc').forEach(function(b){b.onclick=function(){if(trava||b.classList.contains('v')||b.classList.contains('f'))return;b.classList.add('v');tic();ab.push(b);
    if(ab.length===2){jog++;$('#ms').textContent='Ache os pares! Jogadas: '+jog;if(ab[0].textContent===ab[1].textContent){ab.forEach(function(z){z.classList.remove('v');z.classList.add('f');});ab=[];ok++;ding();
      if(ok===8){$('#ms').textContent='🎉 Parabéns! Você achou tudo em '+jog+' jogadas';fala('Parabéns!');}}
      else{trava=true;var t=setTimeout(function(){ab.forEach(function(z){z.classList.remove('v');});ab=[];trava=false;},900);timers.push(t);}}};});
  $('#mN').onclick=function(){go('memoria',true);};
};

/* ---------- dado ---------- */
var D={modo:'troca'};
var PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function face(n){var h='<div style="display:inline-grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#fff;border-radius:26px;padding:22px;width:170px;height:170px;box-shadow:0 8px 18px #0005">';for(var i=0;i<9;i++)h+='<span style="width:32px;height:32px;border-radius:50%;margin:auto;background:'+(PIPS[n].indexOf(i)>-1?'#c8102e':'transparent')+'"></span>';return h+'</div>';}
VIEWS.dado=function(){
  tela.innerHTML=topo('Dado de Natal')+'<main>'+volta()+'<div class="palco"><h3>Dado de Natal</h3><div class="linha"><button class="btn s '+(D.modo==='troca'?'':'w')+'" data-m="troca">🎁 Troca de presentes</button><button class="btn s '+(D.modo==='livre'?'':'w')+'" data-m="livre">🎲 Dado livre (trilha)</button></div>'+
  '<div style="margin:18px 0"><span class="dado" id="dd">'+face(6)+'</span></div><div class="acao" id="da">'+(D.modo==='troca'?'Cada pessoa começa com um presente fechado. Em roda, um por vez joga o dado.':'Jogue o dado e ande as casas da trilha.')+'</div>'+
  '<button class="btn" id="dJ" style="margin-top:14px">🎲 Jogar o dado</button></div></main>';
  $$('[data-m]').forEach(function(b){b.onclick=function(){D.modo=b.dataset.m;go('dado',true);};});
  $('#dJ').onclick=function(){var d=$('#dd'),n=0,t=setInterval(function(){d.innerHTML=face(1+Math.floor(Math.random()*6));tic();if(++n>8){clearInterval(t);var v=1+Math.floor(Math.random()*6);d.innerHTML=face(v);d.classList.remove('gira');void d.offsetWidth;d.classList.add('gira');ding();
    $('#da').textContent=D.modo==='troca'?v+' → '+TROCA[v-1]:'Saiu '+v+'! Ande '+v+(v>1?' casas':' casa')+'.';fala(D.modo==='troca'?TROCA[v-1]:'Saiu '+v);}},80);timers.push(t);};
};

/* ---------- placar ---------- */
var ICS=['🦌','🧝','⛄','🎅','🤶','🐧','⭐','🍪'];
VIEWS.placar=function(){
  var ord=S.teams.map(function(t,i){return i;}).sort(function(a,b){return S.teams[b].p-S.teams[a].p;});
  tela.innerHTML=topo('Placar da Família')+'<main>'+volta()+'<div class="palco"><h3>🏆 Placar do Natal</h3><div class="sub">Os pontos do Quiz, da Mímica e dos Emojis caem aqui. Toque no nome para mudar.</div>'+
  '<div class="equipes">'+ord.map(function(i,pos){var t=S.teams[i];return '<div class="eq'+(pos===0&&t.p>0?' top1':'')+'"><span class="pos">'+(pos+1)+'º</span><span class="ico">'+t.ic+'</span><input data-n="'+i+'" value="'+esc(t.n)+'"><button data-m="'+i+'">−</button><span class="val">'+t.p+'</span><button data-p="'+i+'">+</button></div>';}).join('')+'</div>'+
  '<div class="linha"><button class="btn s" id="pA">+ Equipe</button><button class="btn w s" id="pD">− Equipe</button><button class="btn w s" id="pZ">Zerar pontos</button></div></div></main>';
  $$('[data-n]').forEach(function(inp){inp.onchange=function(){S.teams[+inp.dataset.n].n=inp.value.trim()||'Equipe';salva();};});
  $$('[data-p]').forEach(function(b){b.onclick=function(){S.teams[+b.dataset.p].p++;salva();ding();go('placar',true);};});
  $$('[data-m]').forEach(function(b){b.onclick=function(){var t=S.teams[+b.dataset.m];t.p=Math.max(0,t.p-1);salva();go('placar',true);};});
  $('#pA').onclick=function(){if(S.teams.length>=8)return;var k=S.teams.length;S.teams.push({n:'Equipe '+(k+1),ic:ICS[k%ICS.length],p:0});salva();go('placar',true);};
  $('#pD').onclick=function(){if(S.teams.length<=2)return;S.teams.pop();salva();go('placar',true);};
  $('#pZ').onclick=function(){if(!confirmar('Zerar os pontos de todas as equipes?'))return;S.teams.forEach(function(t){t.p=0;});salva();go('placar',true);};
};

/* =================== BLOQUEIOS =================== */
VIEWS.bloqNatal=function(){
  tela.innerHTML=topo('App Noite de Natal')+'<main>'+volta()+'<div class="palco"><div style="font-size:56px">🎄🔒</div><h3>Jogos de Natal bloqueados</h3><p class="sub" style="margin:8px auto 0;max-width:520px">Bingo com voz, quiz na TV, mímica, roleta, amigo secreto, placar e os jogos para imprimir fazem parte do <b>Kit Natal em Família Completo</b>.</p>'+
  '<a class="btn" style="text-decoration:none;margin-top:16px" href="'+LINK_COMPLETO+'">🔓 Liberar por R$ 17,90</a></div>'+codBox()+'</main>';
  ligaCod();
};
VIEWS.bloqRev=function(){
  var fotos=['02-bingo-da-virada-1','06-quiz-ano-novo-pelo-mundo','11-verdade-ou-desafio','21-cartao-das-12-uvas'];
  tela.innerHTML=topo('Réveillon em Família')+'<main>'+volta()+'<div class="palco revp"><div style="font-size:52px">🥂🔒</div><h3>Kit Réveillon em Família</h3>'+
  '<p class="sub" style="margin:8px auto 0;max-width:540px">Do Natal à virada: libere a área Réveillon no app e receba os PDFs com mais de 20 jogos para a noite do dia 31.</p>'+
  '<ul class="rlist"><li>⏳ <b>Contagem regressiva da virada</b> na TV, com fogos e voz</li><li>🌍 <b>Quiz do Ano Novo pelo mundo</b> com placar</li><li>🎲 <b>Verdade ou desafio</b> da virada</li><li>🤔 <b>Quem é mais provável em 2027?</b></li><li>📄 <b>32 páginas em PDF</b>: bingo da virada, cartão das 12 uvas, bingo de metas, placas para fotos e roteiro da virada</li></ul>'+
  '<div class="rfotos">'+fotos.map(function(f){return '<img src="/img/reveillon/'+f+'.jpg" alt="">';}).join('')+'</div>'+
  '<div class="rpreco"><s>R$ '+PRECO_REV_DE+'</s> <b>R$ '+PRECO_REV+'</b><small>pagamento único</small></div>'+
  '<a class="btn" style="text-decoration:none" href="'+LINK_REV+'">🔓 Liberar o Réveillon</a><p class="sub" style="margin-top:10px;font-size:12.5px">Depois da compra, o acesso chega no seu e-mail e WhatsApp.</p></div>'+codBox()+'</main>';
  ligaCod();
};
function codBox(){return '<div class="box" style="text-align:center"><h4>Já comprei</h4><p>Abra o link que chegou no seu e-mail/WhatsApp ou digite o código:</p><input id="cod" class="codin" placeholder="Código de acesso" autocomplete="off"><div class="err" id="err"></div><button class="btn g s" id="bCod">Liberar</button></div>';}
function ligaCod(){$('#bCod').onclick=function(){var c=$('#cod').value.trim().toUpperCase().replace(/\s/g,'');if(c===CODIGO){libera();ding();go('home',true);}else if(c===CODIGO_REV){liberaRev();ding();go('home',true);}else $('#err').textContent='Código inválido.';};}

/* =================== RÉVEILLON =================== */
function proxAno(){var d=new Date();var y=d.getFullYear();if(d.getMonth()===0&&d.getDate()===1)return null;return y+1;}
var RC={teste:false,fim:0};
VIEWS.rev_conta=function(){
  var ano=new Date().getFullYear()+((new Date().getMonth()===0&&new Date().getDate()<=1)?0:1);
  tela.innerHTML=topo('Contagem da Virada')+'<main>'+volta()+'<div class="palco revp" id="cp"><h3>Contagem regressiva</h3><div class="sub">para '+ano+'</div><div class="cnt" id="cn">--</div><div class="sub" id="cs"></div>'+
  '<div class="linha"><button class="btn w s" id="cT">▶ Testar os últimos 10 segundos</button></div><div class="fogos" id="fg"></div></div><div class="box"><h4>📺 Dica</h4><p>Deixe esta tela aberta na TV a partir das 23h50. Nos últimos 10 segundos, os números ficam enormes e o app conta em voz alta.</p></div></main>';
  var alvo=RC.teste?RC.fim:new Date(ano,0,1,0,0,0).getTime(),ult=-1,festa=false;
  function tick(){var r=Math.ceil((alvo-Date.now())/1000),cn=$('#cn');if(!cn)return;
    if(r<=0){if(!festa){festa=true;cn.textContent='FELIZ '+ano+'!';var bt=$('#cT');if(bt)bt.style.display='none';cn.classList.add('feliz');$('#cs').textContent='🎆🎇🥂';fogos();fala('Feliz ano novo!');ding();setTimeout(ding,300);setTimeout(ding,600);RC.teste=false;}return;}
    if(r<=10){cn.textContent=r;cn.classList.add('big');if(r!==ult){ult=r;som(660+r*30,.25);fala(String(r));}$('#cs').textContent='';}
    else{cn.classList.remove('big');var h=Math.floor(r/3600),m=Math.floor(r%3600/60),ss=r%60;var dd=Math.floor(h/24),hh=h%24;cn.textContent=(dd?dd+'d ':'')+String(hh).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0');$('#cs').textContent=dd?'dias · horas : minutos : segundos':'horas : minutos : segundos';}}
  tick();timers.push(setInterval(tick,200));
  $('#cT').onclick=function(){RC.teste=true;RC.fim=Date.now()+10500;go('rev_conta',true);};
  function fogos(){var f=$('#fg');if(!f)return;var em=['🎆','🎇','✨','🎉','🥂','⭐'];for(var i=0;i<28;i++){var sp=document.createElement('span');sp.textContent=em[i%em.length];sp.style.left=Math.random()*100+'%';sp.style.animationDelay=(Math.random()*1.5)+'s';sp.style.fontSize=(26+Math.random()*30)+'px';f.appendChild(sp);}}
};
var QR={ord:null,i:0};
VIEWS.rev_quiz=function(){
  if(!QR.ord)QR.ord=emb(QUIZ_REV.map(function(_,i){return i;}));
  var q=QUIZ_REV[QR.ord[QR.i%QR.ord.length]];
  tela.innerHTML=topo('Quiz do Ano Novo')+'<main>'+volta()+'<div class="palco revp"><div class="sub">Pergunta '+(QR.i%QR.ord.length+1)+' de '+QR.ord.length+'</div><div class="timer" id="qt">20s</div>'+
  '<div class="perg">'+esc(q[0])+'</div><div class="ops">'+q[1].map(function(o,k){return '<div class="op" data-k="'+k+'"><i>'+'ABC'[k]+'</i>'+esc(o)+'</div>';}).join('')+'</div>'+
  '<div class="linha"><button class="btn" id="qR">Revelar resposta</button><button class="btn w" id="qP">Próxima →</button></div><div id="qpts"></div></div></main>';
  function revela(){limpa();$$('.op').forEach(function(o){o.classList.add(+o.dataset.k===q[2]?'ok':'no');});ding();$('#qpts').innerHTML='<div class="sub" style="margin-top:10px">Quem acertou?</div>'+pontosEquipes();ligaPontos();}
  cron(20,$('#qt'),revela);$('#qR').onclick=revela;$('#qP').onclick=function(){QR.i++;go('rev_quiz',true);};
};
VIEWS.rev_vd=function(){
  tela.innerHTML=topo('Verdade ou Desafio')+'<main>'+volta()+'<div class="palco revp"><h3>Verdade ou desafio da virada</h3><div class="sub">Escolha e sorteie. Vale pular uma vez por rodada!</div>'+
  '<div class="carta" id="vc">🎲</div><div class="linha"><button class="btn" data-t="V">🗣️ Verdade</button><button class="btn g" data-t="D">🔥 Desafio</button><button class="btn w s" data-t="X">Surpresa</button></div></div></main>';
  $$('[data-t]').forEach(function(b){b.onclick=function(){var t=b.dataset.t,l=VD_REV.filter(function(x){return t==='X'||x[0]===t;}),c=l[Math.floor(Math.random()*l.length)];$('#vc').innerHTML='<div><div style="font-size:16px;color:#c8102e;letter-spacing:.1em">'+(c[0]==='V'?'VERDADE':'DESAFIO')+'</div>'+esc(c[1])+'</div>';ding();};});
};
var PR={ord:null,i:0};
VIEWS.rev_prov=function(){
  if(!PR.ord)PR.ord=emb(PROVAVEL_REV);
  var t=PR.ord[PR.i%PR.ord.length];
  tela.innerHTML=topo('Quem é mais provável?')+'<main>'+volta()+'<div class="palco revp"><h3>Quem é mais provável de...</h3><div class="sub">Contem até 3 e todo mundo aponta para alguém!</div>'+
  '<div class="carta">...'+esc(t)+' em '+(new Date().getFullYear()+1)+'?</div><div class="timer" id="pt">3</div><div class="linha"><button class="btn" id="p3">👉 Contar até 3</button><button class="btn w" id="pP">Próxima →</button></div></div></main>';
  $('#p3').onclick=function(){var n=3,el=$('#pt');el.textContent=n;tic();var x=setInterval(function(){n--;if(n<=0){clearInterval(x);el.textContent='APONTEM! 👉';buzina();}else{el.textContent=n;tic();}},800);timers.push(x);};
  $('#pP').onclick=function(){PR.i++;go('rev_prov',true);};
};

/* =================== IMPRIMIR =================== */
function pag(sub,inst,corpo,emo){return '<div class="pg"><div class="pgin"><div class="pt"><div class="n">NATAL <span>'+(emo||'🎅')+'</span></div><div class="s">'+sub+'</div>'+(inst?'<div class="i">'+inst+'</div>':'')+'</div>'+corpo+'<div class="pf">Kit Natal em Família · App Noite de Natal</div></div></div>';}
function imprime(html){pr.innerHTML=html;setTimeout(function(){window.print();},350);}
window.addEventListener('afterprint',function(){pr.innerHTML='';});

function pgBingo(n){var h='',cs=[];for(var i=0;i<n;i++){var f=emb(FIGURAS.map(function(_,k){return k;})).slice(0,24);f.splice(12,0,-1);
  cs.push('<div class="cart"><div class="ct">BINGO DE NATAL <small>Cartela '+(i+1)+'</small></div><div class="cg">'+f.map(function(k){return k<0?'<div class="lv">LIVRE</div>':'<div>'+FIGURAS[k][0]+'<small>'+FIGURAS[k][1]+'</small></div>';}).join('')+'</div></div>');}
  for(var p=0;p<cs.length;p+=2)h+=pag('Bingo de Natal','Marque as figuras sorteadas no app. Quem completar uma linha primeiro grita BINGO!','<div class="cart2">'+cs.slice(p,p+2).join('')+'</div>','🔔');return h;}
function pgQuiz(){var qs=QUIZ.slice(),h='',g='';for(var p=0;p<3;p++){var bl=qs.slice(p*12,p*12+12);
  h+=pag('Quiz de Natal '+(p+1),'Circule a alternativa correta.','<div class="fl">'+bl.map(function(q,i){return '<div class="q"><b>'+(i+1)+'.</b> '+esc(q[0])+'<div class="a">'+q[1].map(function(o,k){return '<span>'+'abc'[k]+') '+esc(o)+'</span>';}).join('')+'</div></div>';}).join('')+'</div>','❓');
  g+='<div><b>Quiz '+(p+1)+':</b> '+bl.map(function(q,i){return (i+1)+'-'+'abc'[q[2]];}).join(' · ')+'</div>';}
  return h+pag('Gabarito dos Quizzes','Para quem está conduzindo o jogo.','<div class="gab">'+g+'</div>','✅');}
function pgEmojis(){return pag('Filmes de Natal em Emojis','Adivinhe o filme de Natal escrito com emojis!','<div class="em">'+EMOJIS.map(function(e,i){return '<div><b>'+(i+1)+'.</b>'+e[0]+'<span></span></div>';}).join('')+'</div>','🎬')+
  pag('Gabarito: Filmes em Emojis','','<div class="gab">'+EMOJIS.map(function(e,i){return '<div><b>'+(i+1)+'.</b> '+e[0]+' → '+esc(e[1])+'</div>';}).join('')+'</div>','✅');}
function pgMimica(){var h='';for(var p=0;p<MIMICA.length;p+=24)h+=pag('Mímica de Natal','Recorte, sorteie uma carta e imite sem falar.','<div class="cc">'+MIMICA.slice(p,p+24).map(function(w,i){return '<div><b>'+(p+i+1)+'</b>'+esc(w)+'</div>';}).join('')+'</div>','🎭');return h;}
function pgMemoria(){var fs=FIGURAS.slice(0,12),cs=fs.concat(fs);return pag('Jogo da Memória','Recorte, embaralhe e vire as cartas. Cada pessoa vira duas por vez.','<div class="cc m">'+cs.map(function(f){return '<div>'+f[0]+'</div>';}).join('')+'</div>','🧠');}
function pgTroca(){return pag('Troca de Presentes com Dados','Cada pessoa começa com um presente fechado. Em roda, joguem o dado um por vez. No fim, abram o que ficou com vocês!','<table class="td">'+TROCA.map(function(t,i){return '<tr><td>'+['⚀','⚁','⚂','⚃','⚄','⚅'][i]+'</td><td>'+(i+1)+'. '+t+'</td></tr>';}).join('')+'</table><div class="i" style="text-align:center;margin-top:5mm;font-weight:700">Se uma ação for impossível, jogue de novo. Dá para usar o dado do app!</div>','🎁');}
function pgRouba(){var r=['Ponham os presentes no centro. Recortem e sorteiem uma ficha por pessoa, usando só os números necessários.','Quem tirou o 1 abre um presente do centro.','Na sua vez, abra um presente do centro ou roube um já aberto de outra pessoa.','Quem teve o presente roubado escolhe outro do centro e abre.','Cada presente só pode ser roubado uma vez por rodada. O jogo acaba quando todos têm um presente.'];
  return pag('Rouba-Presente','Para 3 a 20 pessoas. Cada pessoa traz um presente embrulhado.','<div class="regras">'+r.map(function(t,i){return '<div><b>'+(i+1)+'</b>'+t+'</div>';}).join('')+'</div><div class="fichas">'+Array.from({length:20},function(_,i){return '<div>'+(i+1)+'</div>';}).join('')+'</div>','🎁');}
function pgTrilha(){var esp={4:'Avance 2',8:'Volte 2',12:'Avance 3',17:'Volte 3',22:'Avance 2',27:'Volte 4'},cel=[];
  for(var r=0;r<6;r++){var row=[];for(var c=0;c<5;c++)row.push(r*5+c+1);if(r%2)row.reverse();cel=cel.concat(row);}
  return pag('Trilha do Papai Noel','Jogue o dado, ande as casas e siga as setas. Vence quem chegar ou passar da casa 30!','<div class="tri">'+cel.map(function(n){var t=n===1?'INÍCIO':n===30?'CHEGADA 🎄':esp[n]||'';return '<div class="'+(esp[n]?'r':'')+'">'+n+(t?'<small>'+t+'</small>':'')+'</div>';}).join('')+'</div><div class="i" style="text-align:center;margin-top:4mm;font-weight:700">Sigam a ordem dos números (a trilha vai e volta em zigue-zague). Use um peão por pessoa.</div>','⛄');}
function pgPlacas(){var h='';for(var p=0;p<PLACAS.length;p+=6)h+=pag('Plaquinhas para Fotos','Recorte, cole num palito e capriche na pose!','<div class="pl">'+PLACAS.slice(p,p+6).map(function(t){return '<div>'+esc(t)+'</div>';}).join('')+'</div>','📸');return h;}
function pgAmigo(ns){var h='';if(!ns||!ns.length)ns=Array.from({length:14},function(){return '______________';});for(var p=0;p<ns.length;p+=14)h+=pag('Amigo Secreto','Recorte, dobre e sorteie. Se tirar o próprio nome, devolva e tire outro.','<div class="as">'+ns.slice(p,p+14).map(function(n){return '<div><small>VOCÊ TIROU</small>'+esc(n)+'</div>';}).join('')+'</div>','🎁');return h;}

/* caça-palavras */
function geraCaca(N,nw,dif){var DIRS=dif?[[0,1],[1,0],[1,1],[0,-1],[-1,0],[-1,1]]:[[0,1],[1,0]];
  for(var tent=0;tent<200;tent++){var g=[],ok=true,pos=[],ws=emb(PALAVRAS_CACA.filter(function(w){return w.length<=N;})).slice(0,nw);
    for(var i=0;i<N;i++){g.push([]);for(var j=0;j<N;j++)g[i].push('');}
    for(var w=0;w<ws.length&&ok;w++){var pal=ws[w],put=false;for(var t=0;t<300&&!put;t++){var d=DIRS[Math.floor(Math.random()*DIRS.length)],r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N),er=r+d[0]*(pal.length-1),ec=c+d[1]*(pal.length-1);
      if(er<0||er>=N||ec<0||ec>=N)continue;var cab=true;for(var k=0;k<pal.length;k++){var x=g[r+d[0]*k][c+d[1]*k];if(x&&x!==pal[k]){cab=false;break;}}
      if(cab){for(k=0;k<pal.length;k++){g[r+d[0]*k][c+d[1]*k]=pal[k];pos.push((r+d[0]*k)+','+(c+d[1]*k));}put=true;}}if(!put)ok=false;}
    if(!ok)continue;var AL='ABCDEFGHIJLMNOPRSTUVZ';for(i=0;i<N;i++)for(j=0;j<N;j++)if(!g[i][j])g[i][j]=AL[Math.floor(Math.random()*AL.length)];
    return {g:g,ws:ws,pos:pos};}return null;}
function tabCaca(o,gab){return '<table class="cp">'+o.g.map(function(r,i){return '<tr>'+r.map(function(l,j){return '<td'+(gab&&o.pos.indexOf(i+','+j)>-1?' class="h"':'')+'>'+l+'</td>';}).join('')+'</tr>';}).join('')+'</table>';}
function pgCaca(dif){var N=dif?13:10,o=geraCaca(N,dif?12:8,dif),nome='Caça-Palavras '+(dif?'Difícil':'Fácil'),ins=dif?'Ache as palavras na horizontal, vertical e diagonal (algumas estão de trás para frente).':'Ache as palavras na horizontal ou na vertical.';
  var lista='<div class="cpw">'+o.ws.map(function(w){return '<span>'+w+'</span>';}).join('')+'</div>';
  return pag(nome,ins,tabCaca(o,false)+lista,'🔍')+pag('Gabarito: '+nome,'',tabCaca(o,true)+lista,'✅');}

/* labirinto */
function geraLab(C,Rw){var v=[],w=[];for(var r=0;r<Rw;r++){v.push([]);w.push([]);for(var c=0;c<C;c++){v[r].push(false);w[r].push({n:1,s:1,l:1,o:1});}}
  var st=[[0,0]];v[0][0]=true;while(st.length){var cur=st[st.length-1],r0=cur[0],c0=cur[1],viz=[];
    if(r0>0&&!v[r0-1][c0])viz.push([r0-1,c0,'n','s']);if(r0<Rw-1&&!v[r0+1][c0])viz.push([r0+1,c0,'s','n']);if(c0>0&&!v[r0][c0-1])viz.push([r0,c0-1,'o','l']);if(c0<C-1&&!v[r0][c0+1])viz.push([r0,c0+1,'l','o']);
    if(!viz.length){st.pop();continue;}var nx=viz[Math.floor(Math.random()*viz.length)];w[r0][c0][nx[2]]=0;w[nx[0]][nx[1]][nx[3]]=0;v[nx[0]][nx[1]]=true;st.push([nx[0],nx[1]]);}
  w[0][0].n=0;w[Rw-1][C-1].s=0;return w;}
function svgLab(C,Rw){var w=geraLab(C,Rw),S0=40,W=C*S0,H=Rw*S0,p='';
  for(var r=0;r<Rw;r++)for(var c=0;c<C;c++){var x=c*S0,y=r*S0,k=w[r][c];if(k.n)p+='M'+x+' '+y+'h'+S0;if(k.o)p+='M'+x+' '+y+'v'+S0;if(r===Rw-1&&k.s)p+='M'+x+' '+(y+S0)+'h'+S0;if(c===C-1&&k.l)p+='M'+(x+S0)+' '+y+'v'+S0;}
  return '<svg viewBox="-50 -60 '+(W+100)+' '+(H+120)+'" xmlns="http://www.w3.org/2000/svg"><path d="'+p+'" stroke="#1d5a36" stroke-width="5" stroke-linecap="round" fill="none"/><text x="'+(S0/2)+'" y="-14" font-size="40" text-anchor="middle">🎅</text><text x="'+(W-S0/2)+'" y="'+(H+48)+'" font-size="40" text-anchor="middle">🛷</text></svg>';}
function pgLab(){return [['Fácil',8,10],['Médio',12,15],['Difícil',16,21]].map(function(n){return pag('Labirinto do Papai Noel – '+n[0],'Ajude o Papai Noel a chegar ao trenó!','<div class="lab">'+svgLab(n[1],n[2])+'</div>','🛷');}).join('');}

var IMPR=[
  ['bingo','🔔','Cartelas de Bingo','Cartelas diferentes a cada impressão, 2 por folha',function(){var n=prompt('Quantas cartelas? (2 a 40)','10');n=Math.max(2,Math.min(40,parseInt(n,10)||0));if(!n)return '';return pgBingo(n%2?n+1:n);}],
  ['quiz','❓','Quiz de Natal','3 folhas com 12 perguntas + gabarito',pgQuiz],
  ['emojis','🎬','Filmes em Emojis','14 filmes + gabarito',pgEmojis],
  ['mimica','🎭','Cartas de Mímica','48 cartas para recortar',pgMimica],
  ['caca1','🔍','Caça-Palavras Fácil','Novo a cada impressão + gabarito',function(){return pgCaca(false);}],
  ['caca2','🔎','Caça-Palavras Difícil','Com diagonais + gabarito',function(){return pgCaca(true);}],
  ['lab','🛷','Labirintos','Fácil, médio e difícil (novos a cada impressão)',pgLab],
  ['mem','🧠','Jogo da Memória','24 cartas para recortar',pgMemoria],
  ['trilha','⛄','Trilha do Papai Noel','Tabuleiro com 30 casas',pgTrilha],
  ['troca','🎁','Troca de Presentes com Dados','Tabela de ações',pgTroca],
  ['rouba','🎀','Rouba-Presente','Regras + 20 fichas numeradas',pgRouba],
  ['placas','📸','Plaquinhas para Fotos','12 plaquinhas para recortar',pgPlacas],
  ['amigo','✉️','Amigo Secreto','14 cartões (com nomes, se digitados no sorteio)',function(){var ns=[];(S.nomes||'').split('\n').forEach(function(l){l=l.trim();if(l)ns.push(l);});return pgAmigo(ns);}]
];
VIEWS.imprimir=function(){
  tela.innerHTML=topo('Jogos para Imprimir')+'<main>'+volta()+'<div class="dica">🖨️ Toque em <b>Imprimir</b>. Para guardar ou mandar para a gráfica, escolha <b>"Salvar como PDF"</b> na tela de impressão. Os PDFs completos do kit também estão no seu e-mail/WhatsApp.</div>'+
  '<div class="plist">'+IMPR.map(function(it,i){return '<div class="pitem"><span class="ic">'+it[1]+'</span><div><b>'+it[2]+'</b><small>'+it[3]+'</small></div><button data-i="'+i+'">Imprimir</button></div>';}).join('')+'</div></main>';
  $$('[data-i]').forEach(function(b){b.onclick=function(){var h=IMPR[+b.dataset.i][4]();if(h)imprime(h);};});
};

/* expõe geradores para teste */
window.__knf={S:S,pgBingo:pgBingo,pgQuiz:pgQuiz,pgCaca:pgCaca,pgLab:pgLab,pgMimica:pgMimica,pgEmojis:pgEmojis,pgMemoria:pgMemoria,pgTrilha:pgTrilha,pgTroca:pgTroca,pgRouba:pgRouba,pgPlacas:pgPlacas,pgAmigo:pgAmigo,go:go};

go('home',true);
})();
