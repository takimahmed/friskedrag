/* Chat window for the preview. Opens from the round Chat button and the Chat button in the footer.
   It is a demonstration: quick answers come from the list below and nothing typed here is sent anywhere. */
(function(){
  var fab=document.querySelector('button.chat');if(!fab)return;
  var css='.cw{position:fixed;z-index:70;right:22px;bottom:84px;display:flex;flex-direction:column;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 110px);border-radius:24px;background:#fff;box-shadow:0 30px 70px rgba(10,31,79,.3);overflow:hidden;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .22s ease,transform .22s ease,visibility 0s linear .22s}'
  +'.cw.is-open{opacity:1;visibility:visible;transform:none;transition:opacity .22s ease,transform .22s ease}'
  +'.cw__head{flex:none;display:flex;align-items:center;gap:13px;padding:18px 18px 18px 20px;background:var(--navy);color:#fff}'
  +'.cw__ava{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#fff}'
  +'.cw__ava img{width:32px;height:auto}'
  +'.cw__head div{flex:1;min-width:0}'
  +'.cw__head b{display:block;font-family:var(--display);font-size:18px;font-weight:700;letter-spacing:-.02em}'
  +'.cw__head div span{display:flex;align-items:center;gap:7px;font-size:13px;color:rgba(255,255,255,.82)}'
  +'.cw__head div span::before{content:"";width:8px;height:8px;border-radius:50%;background:#4ade80}'
  +'.cw__x{flex:none;display:grid;place-items:center;width:38px;height:38px;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:none;color:#fff;cursor:pointer}'
  +'.cw__x:hover{border-color:#fff;background:rgba(255,255,255,.12)}'
  +'.cw__x svg{width:16px;height:16px}'
  +'.cw__log{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:18px 16px;background:#f2f3f5}'
  +'.cw__msg{max-width:84%;padding:11px 15px;border-radius:18px;font-size:14.5px;line-height:1.45;overflow-wrap:anywhere}'
  +'.cw__msg--bot{align-self:flex-start;border-bottom-left-radius:6px;background:#fff;color:var(--ink)}'
  +'.cw__msg--me{align-self:flex-end;border-bottom-right-radius:6px;background:var(--navy);color:#fff}'
  +'.cw__msg a{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-weight:700;color:var(--blue);text-decoration:underline;text-underline-offset:3px}'
  +'.cw__msg a svg{width:14px;height:14px}'
  +'.cw__time{align-self:center;font-size:12px;color:#7b8691}'
  +'.cw__chips{display:flex;flex-wrap:wrap;gap:8px;padding-top:2px}'
  +'.cw__chips button{height:36px;padding:0 14px;border:1px solid var(--navy);border-radius:999px;background:#fff;font:inherit;font-size:13.5px;font-weight:700;color:var(--navy);cursor:pointer}'
  +'.cw__chips button:hover{background:var(--navy);color:#fff}'
  +'.cw__form{flex:none;display:flex;align-items:center;gap:8px;padding:12px 12px 12px 16px;border-top:1px solid var(--line);background:#fff}'
  +'.cw__form input{flex:1;min-width:0;height:46px;border:1px solid transparent;border-radius:999px;background:#f2f3f5;padding:0 16px;font:inherit;font-size:15px;color:var(--ink)}'
  +'.cw__form input:focus{outline:none;background:#fff;border-color:var(--blue)}'
  +'.cw__form button{flex:none;display:grid;place-items:center;width:46px;height:46px;border:0;border-radius:50%;background:var(--navy);color:#fff;cursor:pointer}'
  +'.cw__form button:hover{background:var(--blue)}'
  +'.cw__form svg{width:18px;height:18px}'
  +'.cw__note{flex:none;padding:0 16px 10px;background:#fff;font-size:11.5px;text-align:center;color:#7b8691}'
  +'.cw__ava b{font-family:var(--display);font-size:19px;color:var(--navy)}'
  +'.cw__sys{align-self:center;max-width:90%;padding:6px 14px;border-radius:999px;background:#e3e6ea;font-size:12.5px;font-weight:600;text-align:center;color:#55616d}'
  +'.cw__who{align-self:flex-start;margin:4px 0 -4px 6px;font-size:12px;font-weight:700;color:#66727f}'
  +'.cw__chips button.is-main{background:var(--navy);color:#fff}'
  +'.cw__chips button.is-main:hover{background:var(--blue);border-color:var(--blue)}'
  +'.cw__chips button svg{width:15px;height:15px;margin:0 7px -3px 0}'
  +'.cw__end{flex:none;height:32px;margin-right:2px;padding:0 12px;border:1px solid rgba(255,255,255,.35);border-radius:999px;background:none;font:inherit;font-size:12.5px;font-weight:700;color:#fff;cursor:pointer}'
  +'.cw__end:hover{border-color:#fff;background:rgba(255,255,255,.12)}'
  +'.cw__end[hidden]{display:none}'
  +'.chat.is-on svg{display:none}'
  +'@media (prefers-reduced-motion:reduce){.cw,.cw.is-open{transition:none}}'
  +'@media (max-width:720px){.cw{right:12px;left:12px;bottom:80px;width:auto;max-width:none;height:auto;top:12px;max-height:none;border-radius:22px}.has-buybar .cw{bottom:142px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var QA=[
    {q:'Hvor er ordren min?',a:'Du finner status og sporingsnummer for ordrene dine under Konto.',l:'Gå til ordrer',u:'account.html'},
    {q:'Retur og bytte',a:'Du kan lese hvordan retur og bytte fungerer i retningslinjene våre.',l:'Retningslinjer for angrerett',u:'refund-policy.html'},
    {q:'Frakt',a:'Fraktpris beregnes i kassen. Les mer i retningslinjene for frakt.',l:'Retningslinjer for frakt',u:'shipping-policy.html'},
    {q:'Snakk med oss',a:'Ring oss på +4790635935, Mandag - Fredag: 09-17, eller send oss en melding.',l:'Kontakt oss',u:'contact.html'}
  ];
  var box=document.createElement('section');box.className='cw';box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat');box.setAttribute('aria-hidden','true');
  box.innerHTML='<div class="cw__head"><span class="cw__ava" data-ava><img src="assets/logo.png" alt=""></span><div><b data-notr data-name>Friske drag</b><span data-sub>Mandag - Fredag: 09-17</span></div>'
    +'<button class="cw__end" type="button" data-end hidden>Avslutt</button>'
    +'<button class="cw__x" type="button" aria-label="Lukk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    +'<div class="cw__log" aria-live="polite"></div>'
    +'<form class="cw__form"><input type="text" placeholder="Skriv en melding" aria-label="Skriv en melding" autocomplete="off"><button type="submit" aria-label="Send">'
    +'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/></svg></button></form>';
  document.body.appendChild(box);
  var log=box.querySelector('.cw__log'),inp=box.querySelector('input'),started=false;
  function down(){log.scrollTop=log.scrollHeight;setTimeout(function(){log.scrollTop=log.scrollHeight;},60);}
  function say(text,me,link,url){
    var m=document.createElement('p');m.className='cw__msg cw__msg--'+(me?'me':'bot');
    var t=document.createElement('span');t.textContent=text;if(me)t.setAttribute('data-notr','');m.appendChild(t);
    if(link){m.appendChild(document.createElement('br'));var a=document.createElement('a');a.href=url;a.innerHTML='<span></span>'+ARROW;a.firstChild.textContent=link;m.appendChild(a);}
    log.appendChild(m);down();
  }
  function chips(){
    if(live)return;
    var c=document.createElement('div');c.className='cw__chips';
    var p=document.createElement('button');p.type='button';p.className='is-main';
    p.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg><span>Snakk med en person</span>';
    p.addEventListener('click',function(){var asked=p.textContent;c.remove();say(asked,true);connect();});c.appendChild(p);
    QA.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x.q;
      b.addEventListener('click',function(){var asked=b.textContent;c.remove();say(asked,true);setTimeout(function(){say(x.a,false,x.l,x.u);chips();},450);});c.appendChild(b);});
    log.appendChild(c);down();
  }
  /* live agent (demonstration): a named person joins and answers typed messages */
  var live=false,AGENT='Kari',turn=0,
      REPLIES=['Takk! Jeg sjekker det for deg, et øyeblikk.','Kan du sende meg ordrenummeret ditt, så ser jeg på det med en gang?','Den er grei. Er det noe mer jeg kan hjelpe deg med?'];
  function sys(text){var m=document.createElement('p');m.className='cw__sys';m.textContent=text;log.appendChild(m);down();return m;}
  function agent(text){var w=document.createElement('span');w.className='cw__who';w.setAttribute('data-notr','');w.textContent=AGENT;log.appendChild(w);say(text);}
  function head(on){
    box.querySelector('[data-ava]').innerHTML=on?'<b data-notr>'+AGENT.charAt(0)+'</b>':'<img src="assets/logo.png" alt="">';
    box.querySelector('[data-name]').textContent=on?AGENT:'Friske drag';
    box.querySelector('[data-sub]').textContent=on?'Kundeservice':'Mandag - Fredag: 09-17';
    box.querySelector('[data-end]').hidden=!on;
  }
  function connect(){
    live=true;var wait=sys('Kobler deg til kundeservice …');
    setTimeout(function(){
      if(!live)return;
      wait.textContent=AGENT+' fra kundeservice ble med i chatten';head(true);
      setTimeout(function(){if(live)agent('Hei, jeg heter '+AGENT+'. Hva kan jeg hjelpe deg med?');},500);
    },1600);
  }
  function end(){if(!live)return;live=false;head(false);sys('Samtalen er avsluttet');chips();}
  box.querySelector('[data-end]').addEventListener('click',end);
  function start(){
    if(started)return;started=true;
    var d=document.createElement('span');d.className='cw__time';d.textContent='I dag';log.appendChild(d);
    say('Hei! Hvordan kan vi hjelpe deg?');chips();
  }
  function open(v){
    box.classList.toggle('is-open',v);box.setAttribute('aria-hidden',!v);fab.classList.toggle('is-on',v);fab.setAttribute('aria-expanded',v);
    if(v){start();setTimeout(function(){inp.focus();},60);}
  }
  fab.addEventListener('click',function(){open(!box.classList.contains('is-open'));});
  box.querySelector('.cw__x').addEventListener('click',function(){open(false);fab.focus();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('is-open'))open(false);});
  /* the Chat button in the footer contact card */
  [].forEach.call(document.querySelectorAll('.foot__cta button'),function(b){b.addEventListener('click',function(){open(true);});});
  box.querySelector('form').addEventListener('submit',function(e){
    e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value='';
    var old=log.querySelector('.cw__chips');if(old)old.remove();
    say(v,true);
    if(live){
      var typing=sys(AGENT+' skriver …');
      setTimeout(function(){typing.remove();if(live)agent(REPLIES[turn++%REPLIES.length]);},1300);
      return;
    }
    setTimeout(function(){say('Takk for meldingen! Vi svarer deg så snart vi kan. Kundeservice er åpen Mandag - Fredag: 09-17.');chips();},600);
  });
  if(/[?&]chat=1/.test(location.search))open(true);
})();
