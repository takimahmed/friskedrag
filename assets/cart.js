/* Cart quick menu: a side panel that opens from the cart icon in the header
   (and from "Legg i handlekurv"). Sample items only; nothing is sent anywhere. */
(function(){
  var icon=document.querySelector('.top__icons a[href="cart.html"]');
  if(!icon||!window.HTMLDialogElement)return;
  var onCart=/(^|\/)cart\.html$/.test(location.pathname);
  var css='.mc{position:fixed;inset:0 0 0 auto;margin:0;width:460px;max-width:100vw;height:100%;max-height:none;border:0;padding:0;background:#fff;color:var(--ink);box-shadow:-24px 0 60px rgba(10,31,79,.22)}'
  +'.mc[open]{display:flex;flex-direction:column}'
  +'.mc{transform:translateX(100%);transition:transform .32s cubic-bezier(.22,.8,.26,1)}'
  +'.mc.is-in{transform:none}'
  +'.mc::backdrop{background:rgba(10,31,79,.55);opacity:0;transition:opacity .32s ease}'
  +'.mc.is-in::backdrop{opacity:1}'
  +'@media (prefers-reduced-motion:reduce){.mc,.mc::backdrop{transition:none}}'
  +'.mc__head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 24px;background:var(--navy);color:#fff}'
  +'.mc__head h2{display:flex;align-items:center;gap:12px;font-family:var(--display);font-size:24px;font-weight:700;letter-spacing:-.025em}'
  +'.mc__n{display:grid;place-items:center;min-width:28px;height:28px;padding:0 8px;border-radius:999px;background:#fff;font-family:var(--text);font-size:13.5px;font-weight:800;letter-spacing:0;color:var(--navy)}'
  +'.mc__x{display:grid;place-items:center;width:42px;height:42px;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:none;color:#fff;cursor:pointer}'
  +'.mc__x:hover{background:rgba(255,255,255,.12);border-color:#fff}'
  +'.mc__x svg{width:18px;height:18px}'
  +'.mc__list{flex:1;overflow-y:auto;list-style:none;margin:0;padding:6px 24px}'
  +'.mc__item{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:6px 16px;align-items:start;padding:18px 0;border-bottom:1px solid var(--line)}'
  +'.mc__pic{grid-row:1/3;display:grid;place-items:center;width:76px;height:76px;border-radius:16px;background:#f2f3f5}'
  +'.mc__pic img{width:46px;height:46px;object-fit:contain}'
  +'.mc__name{display:block;font-family:var(--display);font-size:16.5px;font-weight:700;letter-spacing:-.015em;line-height:1.25;color:var(--navy)}'
  +'.mc__name:hover{text-decoration:underline;text-underline-offset:3px}'
  +'.mc__opt{margin-top:3px;font-size:13.5px;color:#66727f}'
  +'.mc__del{display:grid;place-items:center;width:36px;height:36px;margin:-6px -8px 0 0;border:0;border-radius:50%;background:none;color:#7b8691;cursor:pointer}'
  +'.mc__del:hover{background:#fdecea;color:var(--red)}'
  +'.mc__del svg{width:17px;height:17px}'
  +'.mc__row{grid-column:2/4;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:4px}'
  +'.mc__qty{display:inline-flex;align-items:center;height:38px;border:1px solid var(--line);border-radius:999px}'
  +'.mc__qty button{display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:50%;background:none;color:var(--navy);cursor:pointer}'
  +'.mc__qty button:hover{background:var(--mist)}'
  +'.mc__qty svg{width:13px;height:13px}'
  +'.mc__qty b{min-width:22px;text-align:center;font-size:15px;font-weight:800;color:var(--navy)}'
  +'.mc__total{font-size:17px;font-weight:800;letter-spacing:-.01em;color:var(--navy);white-space:nowrap}'
  +'.mc__foot{padding:20px 24px 24px;border-top:1px solid var(--line);background:#f2f3f5}'
  +'.mc__sum{display:flex;align-items:baseline;justify-content:space-between;gap:12px}'
  +'.mc__sum span{font-size:15.5px;font-weight:700}'
  +'.mc__sum b{font-size:26px;font-weight:800;letter-spacing:-.02em;color:var(--navy)}'
  +'.mc__note{margin-top:6px;font-size:13.5px;color:#66727f}'
  +'.mc__btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}'
  +'.mc__btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:54px;border-radius:999px;border:1px solid var(--navy);font-size:15.5px;font-weight:700;color:var(--navy);background:#fff}'
  +'.mc__btn:hover{background:#e8f0fc}'
  +'.mc__btn--go{background:var(--navy);color:#fff}'
  +'.mc__btn--go:hover{background:var(--blue);border-color:var(--blue)}'
  +'.mc__btn svg{width:16px;height:16px}'
  +'.mc__empty{flex:1;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:40px 24px;text-align:center}'
  +'.mc__empty i{display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:#f2f3f5;color:var(--navy)}'
  +'.mc__empty i svg{width:34px;height:34px}'
  +'.mc__empty h3{font-family:var(--display);font-size:24px;font-weight:700;letter-spacing:-.025em;color:var(--navy)}'
  +'.mc.is-empty .mc__list,.mc.is-empty .mc__foot{display:none}'
  +'.mc.is-empty .mc__empty{display:flex}'
  +'.top__icons a[href="cart.html"]{position:relative}'
  +'.mcbadge{position:absolute;top:2px;right:0;display:grid;place-items:center;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:var(--red);font-size:11px;font-weight:800;line-height:1;color:#fff}'
  +'.mcbadge[hidden]{display:none}'
  +'@media (max-width:720px){.mc__head{padding:16px 18px}.mc__head h2{font-size:21px}.mc__list{padding:2px 18px}.mc__item{grid-template-columns:64px minmax(0,1fr) auto;gap:6px 12px;padding:16px 0}.mc__pic{width:64px;height:64px;border-radius:14px}.mc__pic img{width:40px;height:40px}.mc__name{font-size:15.5px}.mc__foot{padding:16px 18px 18px}.mc__sum b{font-size:23px}.mc__btn{height:50px;font-size:15px}.mcbadge{top:0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* The cart is kept in the browser (localStorage) so every page shows the same items.
     First visit starts with two sample items. */
  var KEY='fd-cart',ITEMS=null;
  try{ITEMS=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  if(!Array.isArray(ITEMS))ITEMS=[
    {t:'OXVA Xlim GO Lite Pod Kit 30W',o:'Color: Brun',p:299,q:1,u:'product.html',img:'assets/icon-kits.png'},
    {t:'Nexlim GO Pod Kit',o:'Farge: Space Grey',p:429,q:2,u:'product.html?p=nexlim-go-pod-kit',img:'assets/icon-kits.png'}
  ];
  function save(){try{localStorage.setItem(KEY,JSON.stringify(ITEMS));}catch(e){}}
  function add(it){
    var same=ITEMS.filter(function(x){return x.t===it.t&&x.o===it.o;})[0];
    if(same)same.q+=it.q;else ITEMS.push(it);
    save();draw();
  }
  function price(s){return parseFloat(String(s).replace(/[^\d,]/g,'').replace(',','.'))||0;}
  function nok(v){return v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' NOK';}
  function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild;}

  var dlg=el('<dialog class="mc" aria-labelledby="mc-title">'
    +'<div class="mc__head"><h2 id="mc-title"><span>Handlevognen din</span><span class="mc__n" data-n data-notr></span></h2>'
    +'<button class="mc__x" type="button" aria-label="Lukk" data-x><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    +'<ul class="mc__list"></ul>'
    +'<div class="mc__empty"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.500l2.300 11h10.400L20.500 7H7"/><circle cx="9.500" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/></svg></i><h3>Vognen din er tom</h3><a class="mc__btn mc__btn--go" style="padding:0 26px" href="collection.html">Fortsette å handle '+ARROW+'</a></div>'
    +'<div class="mc__foot"><p class="mc__sum"><span>Delsum</span><b data-sum data-notr></b></p>'
    +'<p class="mc__note">Avgift inkludert. Shipping beregnes i kassen.</p>'
    +'<div class="mc__btns"><a class="mc__btn" href="cart.html">Vis handlekurv</a><a class="mc__btn mc__btn--go" href="checkout.html">Sjekk ut '+ARROW+'</a></div></div>'
    +'</dialog>');
  document.body.appendChild(dlg);
  var badge=el('<span class="mcbadge" data-notr></span>');icon.appendChild(badge);
  var list=dlg.querySelector('.mc__list');

  function draw(){
    list.innerHTML='';var n=0,sum=0;
    ITEMS.forEach(function(it,i){
      n+=it.q;sum+=it.q*it.p;
      var li=el('<li class="mc__item"><span class="mc__pic"><img alt=""></span>'
        +'<div><a class="mc__name"></a><p class="mc__opt"></p></div>'
        +'<button class="mc__del" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>'
        +'<div class="mc__row"><span class="mc__qty"><button type="button" data-d="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button><b data-notr></b><button type="button" data-d="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button></span><span class="mc__total" data-notr></span></div></li>');
      var a=li.querySelector('.mc__name');a.textContent=it.t;a.href=it.u;li.querySelector('img').src=it.img||'assets/icon-kits.png';
      li.querySelector('.mc__opt').hidden=!it.o;
      li.querySelector('.mc__opt').textContent=it.o;
      li.querySelector('.mc__qty b').textContent=it.q;
      li.querySelector('.mc__total').textContent=nok(it.q*it.p);
      li.querySelector('.mc__del').setAttribute('aria-label','Fjern '+it.t);
      li.querySelector('[data-d="-1"]').setAttribute('aria-label','Reduser mengde for '+it.t);
      li.querySelector('[data-d="1"]').setAttribute('aria-label','Øk mengde for '+it.t);
      li.querySelector('.mc__del').addEventListener('click',function(){ITEMS.splice(i,1);save();draw();});
      [].forEach.call(li.querySelectorAll('[data-d]'),function(b){b.addEventListener('click',function(){it.q=Math.max(1,it.q+ +b.dataset.d);save();draw();});});
      list.appendChild(li);
    });
    dlg.classList.toggle('is-empty',!ITEMS.length);
    dlg.querySelector('[data-n]').textContent=n;dlg.querySelector('[data-n]').hidden=!n;
    dlg.querySelector('[data-sum]').textContent=nok(sum);
    badge.textContent=n;badge.hidden=!n;
  }
  draw();
  var timer;
  function open(){
    clearTimeout(timer);
    if(!dlg.open)dlg.showModal();
    dlg.getBoundingClientRect();           /* start from the off-screen position */
    dlg.classList.add('is-in');
  }
  function shut(){
    if(!dlg.open)return;
    dlg.classList.remove('is-in');
    clearTimeout(timer);
    timer=setTimeout(function(){dlg.close();},matchMedia('(prefers-reduced-motion:reduce)').matches?0:330);
  }
  dlg.addEventListener('cancel',function(e){e.preventDefault();shut();});
  window.fdCart={open:open,add:add};
  if(!onCart)icon.addEventListener('click',function(e){e.preventDefault();open();});
  dlg.querySelector('[data-x]').addEventListener('click',shut);
  dlg.addEventListener('click',function(e){if(e.target===dlg)shut();});
  /* "Legg i handlekurv" on the product page and in quick view adds the product and opens the panel */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.prod__cta,.qv__btns .btn,[data-buy]');
    if(!b||b.tagName==='A'||onCart)return;
    e.preventDefault();e.stopImmediatePropagation();
    var q=document.getElementById('qv'),it;
    if(q&&q.open&&q.contains(b)){
      var o=q.querySelector('[data-f=o]'),pic=q.querySelector('.qv__pic img');
      it={t:q.querySelector('[data-f=t]').textContent,o:o&&!o.hidden?o.textContent:'',p:price(q.querySelector('[data-f=p]').textContent),q:1,
          u:q.querySelector('[data-f=u]').getAttribute('href'),img:pic?pic.getAttribute('src'):''};
      q.close();
    }else{
      var h=document.querySelector('.prod__buy h1'),c=document.querySelector('[data-color]'),n=document.getElementById('qty');
      if(!h)return;
      var lab=c&&c.parentNode;it={t:h.textContent,o:c&&c.textContent&&!lab.parentNode.hidden?lab.textContent.trim():'',p:price(document.querySelector('.prod__price').textContent),
          q:Math.max(1,parseInt(n&&n.value,10)||1),u:(location.pathname.split('/').pop()||'product.html')+location.search,img:document.querySelector('.prod__pic img').getAttribute('src')};
    }
    add(it);open();
  },true);
  /* cart page: show the same items and keep changes */
  var cl=document.getElementById('cartList');
  if(onCart&&cl){
    var tpl=cl.querySelector('.citem');
    if(tpl){
      tpl=tpl.cloneNode(true);cl.innerHTML='';
      ITEMS.forEach(function(it){
        var li=tpl.cloneNode(true);li.dataset.price=it.p;
        li.querySelector('img').src=it.img||'assets/icon-kits.png';
        var a=li.querySelector('.citem__name');a.textContent=it.t;a.href=it.u;
        var o=li.querySelector('.citem__opt');o.textContent=it.o;o.hidden=!it.o;
        li.querySelector('.citem__unit').textContent=nok(it.p);
        li.querySelector('input').value=it.q;
        li.querySelector('[data-q="-1"]').setAttribute('aria-label','Reduser mengde for '+it.t);
        li.querySelector('[data-q="1"]').setAttribute('aria-label','Øk mengde for '+it.t);
        li.querySelector('.citem__del').setAttribute('aria-label','Fjern '+it.t);
        cl.appendChild(li);
      });
      cl.dispatchEvent(new Event('change'));
      var sync=function(){setTimeout(function(){
        ITEMS=[].map.call(cl.querySelectorAll('.citem'),function(li){
          var a=li.querySelector('.citem__name'),o=li.querySelector('.citem__opt');
          return {t:a.textContent,o:o.hidden?'':o.textContent,p:+li.dataset.price,q:Math.max(1,parseInt(li.querySelector('input').value,10)||1),u:a.getAttribute('href'),img:li.querySelector('img').getAttribute('src')};
        });
        save();draw();
      },0);};
      cl.addEventListener('click',sync);cl.addEventListener('change',sync);
    }
  }
  if(/[?&]cart=1/.test(location.search))open();
})();
