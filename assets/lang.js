/* Language switch (Norsk / English) for the preview pages.
   Norwegian is the page text; English is applied on top from the list below.
   Product names, product descriptions and the policy texts are store content and stay as written. */
(function(){
  var KEY='fd-lang',lang='no';
  try{lang=localStorage.getItem(KEY)==='en'?'en':'no';}catch(e){}
  var T={
    'Hopp til innholdet':'Skip to content',
    'Problemfritt retur og bytte innen 14 dager':'Hassle-free returns and exchanges within 14 days',
    'Pålitelig garanti og support':'Reliable warranty and support',
    'Sertifiserte og kvalitetstestede produkter':'Certified and quality-tested products',
    'Kundeservice Mandag - Fredag: 09-17':'Customer service Monday - Friday: 09-17',
    'Startsett fra 59,00 NOK':'Starter kits from 59,00 NOK',
    'Se Startsett':'See starter kits',
    'Mandag - Fredag: 09-17':'Monday - Friday: 09-17',
    'Hjem':'Home','Startsett':'Starter kits','Snusaroma':'Snus aroma','Tanker':'Tanks','Coiler':'Coils','Tilbehør':'Accessories',
    'Søk':'Search','Logg Inn':'Log in','Logg inn':'Log in','Handlevogn':'Cart','Handlekurv':'Cart','Brødsmuler':'Breadcrumbs',
    'Kontakt oss':'Contact us',
    'Her vil du finne produkter som kan hjelpe deg med å stumpe røyken.':'Here you will find products that can help you quit smoking.',
    'Du må være over 18 år gammel for og handle produkter hos oss':'You must be over 18 years old to buy products from us',
    'Kategorier':'Categories','Bonger':'Bongs','Informasjon':'Information',
    'Org nummer: 817187742':'Org. number: 817187742','Til toppen':'Back to top',
    'Er du over 18 år?':'Are you over 18?','Ja':'Yes','Nei':'No',
    'Startpakke':'Starter pack','Vis alle':'View all','Favoritter av E‑væske':'E-liquid favourites',
    'Våre fordeler':'Our benefits',
    'Full garantidekning med dedikert assistanse etter garantien når du trenger det.':'Full warranty cover with dedicated help after the warranty whenever you need it.',
    'Problemfritt retur og bytte':'Hassle-free returns and exchanges',
    'Ikke fornøyd? Returner eller bytt produktet ditt innen 14 dager—uten stress.':'Not happy? Return or exchange your product within 14 days, stress-free.',
    'Hvert produkt er grundig testet og fullt sertifisert for din trygghet.':'Every product is thoroughly tested and fully certified for your safety.',
    'Utsolgt':'Sold out','Fra':'From','Til':'To',
    /* collection */
    'Filtrer og sorter':'Filter and sort','Slett alt':'Clear all','På lager':'In stock','Ikke på lager':'Out of stock',
    'Nullstille':'Reset','Søke om':'Apply','Klar':'Done','Sorter etter:':'Sort by:','Sorter etter':'Sort by',
    'Mest relevant':'Most relevant','Bestselger':'Best selling','Alfabetisk, A–Å':'Alphabetically, A–Z','Alfabetisk, Å–A':'Alphabetically, Z–A',
    'Pris, lav til høy':'Price, low to high','Pris, høy til lav':'Price, high to low','Dato, gammelt til nytt':'Date, old to new','Dato, nytt til gammelt':'Date, new to old',
    'Ingen produkter funnet':'No products found','Legg i handlekurv':'Add to cart','Vis alle detaljer':'View full details','Lukk':'Close',
    'Sider':'Pages','Neste side':'Next page',
    'Samlinger':'Collections','Batterier & Batteritilbehør':'Batteries & Battery Accessories','Batterier og Batteritilbehør':'Batteries and Battery Accessories',
    'Bonger & Tilbehør':'Bongs & Accessories','Drikke':'Drinks','Drip Tips & Tilbehør':'Drip Tips & Accessories','Engangsvape':'Disposable vapes',
    'Gjør det Selv':'Do It Yourself','Helseprodukter':'Health products','Startpakker':'Starter packs','Tobakk & Sigarer':'Tobacco & Cigars','Vape Tilbehør':'Vape Accessories',
    /* product */
    'Leverandør:':'Vendor:','Mengde':'Quantity','På lager!':'In stock!','Avgift inkludert.':'Tax included.','beregnes i kassen.':'calculated at checkout.',
    'Jeg er enig med':'I agree with the','Vilkår og betingelser.':'Terms and conditions.','Vilkår og betingelser':'Terms and conditions',
    'Kopier link':'Copy link','Trygg handel':'Safe shopping','Produkt spesifikasjoner':'Product specifications',
    'Batteri':'Battery','Styrke':'Power','Vekt':'Weight','Toppfyllingspatron':'Top-fill cartridge',
    'OXVA Xlim Go Lite er et slankt og lett pod-sett i Xlim-serien med et 1000 mAh batteri og 5 til 30 W styrke. Den kjører på Unitech 2.0 og veier 41,5 g, noe som gjør den til et av de letteste settene i Xlim-serien. Justerbar luftstrøm, RGB-batteriindikator og USB-C-lading på 5 V/1 A.':'OXVA Xlim Go Lite is a slim, light pod kit in the Xlim series with a 1000 mAh battery and 5 to 30 W of power. It runs on Unitech 2.0 and weighs 41.5 g, which makes it one of the lightest kits in the Xlim series. Adjustable airflow, RGB battery indicator and USB-C charging at 5 V/1 A.',
    'Settet leveres med én 0,8 ohm Xlim toppfyllingspatron (2 ml TPD) og fungerer med hele serien av Xlim-poder, inkludert toppfyllings-, EZ- og V2-patroner i 0,4, 0,6, 0,8 og 1,2 ohm.':'The kit comes with one 0.8 ohm Xlim top-fill cartridge (2 ml TPD) and works with the whole range of Xlim pods, including top-fill, EZ and V2 cartridges in 0.4, 0.6, 0.8 and 1.2 ohm.',
    'Viktige funksjoner':'Key features',
    '1000 mAh batteri i opptil to dagers bruk ved moderat MTL-vaping':'1000 mAh battery for up to two days of use with moderate MTL vaping',
    '5 til 30 W styrke med Unitech 2.0-teknologi':'5 to 30 W of power with Unitech 2.0 technology',
    '41,5 g, et av de letteste Xlim-settene':'41.5 g, one of the lightest Xlim kits',
    'Full Xlim pod-serie med toppfylling, EZ- og V2-patroner på 0,4, 0,6, 0,8 og 1,2 ohm':'Full Xlim pod range with top-fill, EZ and V2 cartridges in 0.4, 0.6, 0.8 and 1.2 ohm',
    'Toppfyllingspatron inkludert på 0,8 ohm (2 ml TPD)':'0.8 ohm top-fill cartridge included (2 ml TPD)',
    'Justerbar luftstrøm fra tett MTL til løsere drag':'Adjustable airflow from tight MTL to a looser draw',
    'RGB-batteriindikator viser ladenivået med et raskt blikk':'RGB battery indicator shows the charge level at a glance',
    'USB-C-lading på 5V/1A':'USB-C charging at 5V/1A',
    'Har et spørsmål?':'Have a question?','Navn':'Name','E-post':'Email','Telefonnummer':'Phone number','Telefon':'Phone','Kommentar':'Comment','Sende inn':'Send',
    'Brun':'Brown',
    /* cart */
    'Handlekurven din':'Your cart','Handlevognen din':'Your cart','Fortsette å handle':'Continue shopping','Produkt':'Product',
    'Har en konto?':'Have an account?','for å sjekke ut raskere.':'to check out faster.','Bestill spesialinstruksjoner':'Order special instructions',
    'Delsum':'Subtotal','Vis handlekurv':'View cart','Avgift inkludert. Shipping beregnes i kassen.':'Tax included. Shipping calculated at checkout.','Sjekk ut':'Check out','Vognen din er tom':'Your cart is empty',
    /* checkout */
    'Kasse':'Checkout','Kontakt':'Contact','E-post eller mobilnummer':'Email or mobile phone number','Send meg nyheter og tilbud på e-post':'Email me with news and offers',
    'Levering':'Delivery','Land/region':'Country/region','Norge':'Norway','Fornavn':'First name','Etternavn':'Last name','Adresse':'Address',
    'Leilighet, suite osv. (valgfritt)':'Apartment, suite, etc. (optional)','Postnummer':'Postal code','Sted':'City',
    'Fraktmetode':'Shipping method','Skriv inn leveringsadressen din for å se tilgjengelige fraktmetoder.':'Enter your shipping address to view available shipping methods.',
    'Betaling':'Payment','Alle transaksjoner er sikre og krypterte.':'All transactions are secure and encrypted.','Kredittkort':'Credit card',
    'Kortnummer':'Card number','Utløpsdato (MM / ÅÅ)':'Expiration date (MM / YY)','Sikkerhetskode':'Security code','Navn på kortet':'Name on card',
    'Bruk leveringsadresse som faktureringsadresse':'Use shipping address as billing address','Betal nå':'Pay now','Ordresammendrag':'Order summary',
    'Bruk':'Apply','Frakt':'Shipping','Angi leveringsadresse':'Enter shipping address','Totalt':'Total','Vilkår':'Terms','Rabattkode eller gavekort':'Discount code or gift card',
    /* account */
    'Konto':'Account','Hei, Ola. Her finner du ordrene dine, profilen din og adressene dine.':'Hi, Ola. Here you will find your orders, your profile and your addresses.',
    'Ordrer':'Orders','Profil':'Profile','Adresser':'Addresses','Logg ut':'Log out','På vei':'On its way','Levert':'Delivered',
    'og 1 annen vare · 3 varer':'and 1 other item · 3 items','1 vare':'1 item','Vis ordre':'View order','Rediger':'Edit',
    'Standardadresse':'Default address','Slett':'Delete','Legg til adresse':'Add address',
    /* other pages */
    '404 ikke funnet':'404 not found','Side ikke funnet':'Page not found',
    'Juridisk merknad':'Legal notice','Personvernerklæring':'Privacy policy','Retningslinjer for angrerett':'Refund policy','Retningslinjer for frakt':'Shipping policy','Vilkår for bruk':'Terms of service',
    'Forrige side':'Previous page',
    'Skriv en melding':'Write a message','Snakk med en person':'Talk to a person','Avslutt':'End chat','Kundeservice':'Customer service',
    'Kobler deg til kundeservice …':'Connecting you to customer service …','Samtalen er avsluttet':'The chat has ended',
    'Takk! Jeg sjekker det for deg, et øyeblikk.':'Thanks! Let me check that for you, one moment.',
    'Kan du sende meg ordrenummeret ditt, så ser jeg på det med en gang?':'Could you send me your order number, and I will look at it right away?',
    'Den er grei. Er det noe mer jeg kan hjelpe deg med?':'All good. Is there anything else I can help you with?','I dag':'Today','Hei! Hvordan kan vi hjelpe deg?':'Hi! How can we help you?',
    'Hvor er ordren min?':'Where is my order?','Retur og bytte':'Returns and exchanges','Snakk med oss':'Talk to us',
    'Du finner status og sporingsnummer for ordrene dine under Konto.':'You will find the status and tracking number for your orders under Account.','Gå til ordrer':'Go to orders',
    'Du kan lese hvordan retur og bytte fungerer i retningslinjene våre.':'You can read how returns and exchanges work in our policy.',
    'Fraktpris beregnes i kassen. Les mer i retningslinjene for frakt.':'Shipping is calculated at checkout. Read more in the shipping policy.',
    'Ring oss på +4790635935, Mandag - Fredag: 09-17, eller send oss en melding.':'Call us on +4790635935, Monday - Friday: 09-17, or send us a message.',
    'Takk for meldingen! Vi svarer deg så snart vi kan. Kundeservice er åpen Mandag - Fredag: 09-17.':'Thanks for your message! We will reply as soon as we can. Customer service is open Monday - Friday: 09-17.',
    'Tilbake til ordrer':'Back to orders','Kjøp igjen':'Buy again','Bestilt':'Ordered','Behandlet':'Processed','Sendt':'Shipped','Varer':'Items',
    'Leveringsadresse':'Shipping address','Faktureringsadresse':'Billing address','Samme som leveringsadresse':'Same as shipping address','Sporingsnummer:':'Tracking number:','Fortsett':'Continue',
    'Skriv inn e-postadressen din, så sender vi deg en påloggingskode.':'Enter your email address and we will send you a login code.',
    'Ved å fortsette godtar du':'By continuing you agree to the','og':'and',
    'Kontoen din hos Friske drag':'Your account at Friske drag','Se ordrene dine':'See your orders','Lagre adressene dine':'Save your addresses','Sjekk ut raskere':'Check out faster'
  };
  var MON={januar:'January',februar:'February',mars:'March',april:'April',mai:'May',juni:'June',juli:'July',august:'August',september:'September',oktober:'October',november:'November',desember:'December'};
  var R=[
    [/^(\d+) produkt(er)?$/,function(m){return m[1]+(m[1]==='1'?' product':' products');}],
    [/^(\d+) Varer$/,function(m){return m[1]+' items';}],
    [/^1 Punkt$/,function(){return '1 item';}],
    [/^Høyeste pris er (.+) kr$/,function(m){return 'The highest price is '+m[1]+' kr';}],
    [/^Søk: (\d+) resultater funnet for «(.*)»(.*)$/,function(m){return 'Search: '+m[1]+' results found for «'+m[2]+'»'+m[3];}],
    [/^Vis alle resultater \((\d+)\)$/,function(m){return 'View all results ('+m[1]+')';}],
    [/^(.+) fra kundeservice ble med i chatten$/,function(m){return m[1]+' from customer service joined the chat';}],
    [/^(.+) skriver …$/,function(m){return m[1]+' is typing …';}],
    [/^Hei, jeg heter (.+)\. Hva kan jeg hjelpe deg med\?$/,function(m){return 'Hi, my name is '+m[1]+'. What can I help you with?';}],
    [/^(\d+) på lager$/,function(m){return m[1]+' in stock';}],
    [/^Kun (\d+) igjen på lager$/,function(m){return 'Only '+m[1]+' left in stock';}],
    [/^Forventet (.+)$/,function(m){return 'Expected '+m[1];}],
    [/^Ordre (#\d+)$/,function(m){return 'Order '+m[1];}],
    [/^(\d+)\. ([a-zæøå]+) (\d{4})$/,function(m){return MON[m[2]]?m[1]+' '+MON[m[2]]+' '+m[3]:null;}],
    [/^Inkludert (.+) i avgifter$/,function(m){return 'Including '+m[1]+' in taxes';}],
    [/^Reduser mengde for (.+)$/,function(m){return 'Decrease quantity for '+m[1];}],
    [/^Øk mengde for (.+)$/,function(m){return 'Increase quantity for '+m[1];}],
    [/^Fjern (.+)$/,function(m){return 'Remove '+m[1];}],
    [/^Farge: $/,function(){return 'Colour: ';}],
    [/^Farge: (.+)$/,function(m){return 'Colour: '+m[1];}],
    [/^Color: Brun$/,function(){return 'Color: Brown';}],
    [/^(.*)\(forhåndsvisning\)$/,function(m){return m[1]+'(preview)';}]
  ];
  function tr(s){
    var k=s.replace(/\s+/g,' ').trim();if(!k)return null;
    var o=Object.prototype.hasOwnProperty.call(T,k)?T[k]:null;
    if(o===null)for(var i=0;i<R.length;i++){var m=k.match(R[i][0]);if(m){o=R[i][1](m);break;}}
    if(o===null||o===undefined)return null;
    return s.match(/^\s*/)[0]+o+s.match(/\s*$/)[0];
  }
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1};
  function node(n){
    if(n.nodeType===3){var p=n.parentNode;if(!p||SKIP[p.nodeName]||(p.closest&&p.closest('.rte,[data-notr]')))return;var t=tr(n.nodeValue);if(t!==null&&t!==n.nodeValue)n.nodeValue=t;return;}
    if(n.nodeType!==1||SKIP[n.nodeName]||n.classList.contains('rte'))return;
    ['placeholder','aria-label','title'].forEach(function(a){var v=n.getAttribute(a);if(v){var t=tr(v);if(t!==null&&t!==v)n.setAttribute(a,t);}});
    for(var c=n.firstChild;c;c=c.nextSibling)node(c);
  }
  function english(){
    document.documentElement.lang='en';
    var t=tr(document.title);if(t)document.title=t;
    node(document.body);
    new MutationObserver(function(ms){ms.forEach(function(m){
      if(m.type==='characterData')node(m.target);else [].forEach.call(m.addedNodes,node);
    });}).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  function buttons(){
    [].forEach.call(document.querySelectorAll('[data-lang]'),function(b){
      var en=lang==='en';
      b.setAttribute('aria-label',en?'Bytt til norsk':'Switch to English');
      b.querySelector('.lang__long').textContent=en?'Norsk':'English';
      b.querySelector('.lang__short').textContent=en?'NO':'EN';
      b.addEventListener('click',function(){
        try{localStorage.setItem(KEY,en?'no':'en');}catch(e){}
        location.reload();
      });
    });
  }
  function start(){buttons();if(lang==='en')english();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
