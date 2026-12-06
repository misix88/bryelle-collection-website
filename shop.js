// Bryelle webshop – webshop-dev ág, TESZT MÓD: nincs fizetés, nem megy ki rendelés.
// Termékek és szállítási módok: products.json. Később ide jön a Stripe/Barion + Számlázz.hu (Számla Agent) bekötés (Cloudflare Pages Function).
{
  const TEST_MODE = true;
  // ÉLES KAPCSOLÓK: amíg nincs vállalkozás + valódi termékek, a webshop és a jogi oldalak linkjei rejtve vannak.
  const SHOP_ENABLED = false;   // true = webshop szekció, kosár gomb és menüpont látszik
  const LEGAL_READY  = false;   // true = Impresszum / Adatkezelés linkek látszanak (ha a cégadatok ki vannak töltve)
  if(!LEGAL_READY) document.querySelectorAll('.legal-link').forEach(el => el.hidden = true);
  if(!SHOP_ENABLED){
    ['bolt','cartBtn','drawer','drawerBg'].forEach(id => { const el = document.getElementById(id); if(el) el.remove(); });
    document.querySelectorAll('a[href="#bolt"]').forEach(a => { if(a.closest('.navlinks')) a.parentElement.remove(); else a.setAttribute('href', '#kollekciok'); });
  }
  const UI = {
    hu:{shop_eyebrow:"Webshop",shop_h2:"Válogass a műhely darabjai közül",shop_p:"Minden darab kézzel készül, ezért a készlet kicsi és változó.",test:"Teszt mód: a vásárlás még nem él, fizetés és valódi rendelés nem történik.",all:"Mind",earrings:"Fülbevalók",engraved:"Gravírozott",print3d:"3D nyomtatott",textile:"Varrott és horgolt",add:"Kosárba",sold:"Elfogyt",left:"db raktáron",cart:"Kosár",empty:"A kosarad üres.",subtotal:"Részösszeg",shipping:"Szállítás",total:"Összesen",checkout:"Tovább a pénztárhoz",back:"← Vissza a kosárhoz",name:"Név",email:"E-mail",phone:"Telefon",addr:"Szállítási cím",ship:"Szállítási mód",note:"Megjegyzés (opcionális)",terms:"Elfogadom az ÁSZF-et és az adatkezelési tájékoztatót.",order:"Megrendelés (teszt)",done:"Teszt rendelés összeállítva – élesben itt jönne a fizetés és a számla.",vat:"Alanyi adómentes, az ár ÁFA-t nem tartalmaz.",nav:"Webshop"},
    en:{shop_eyebrow:"Shop",shop_h2:"Choose from the workshop's pieces",shop_p:"Every piece is handmade, so stock is small and changes often.",test:"Test mode: checkout is not live yet, no payment or real order is made.",all:"All",earrings:"Earrings",engraved:"Engraved",print3d:"3D-printed",textile:"Sewn & crocheted",add:"Add to cart",sold:"Sold out",left:"in stock",cart:"Cart",empty:"Your cart is empty.",subtotal:"Subtotal",shipping:"Shipping",total:"Total",checkout:"Go to checkout",back:"← Back to cart",name:"Name",email:"Email",phone:"Phone",addr:"Shipping address",ship:"Shipping method",note:"Note (optional)",terms:"I accept the terms and the privacy notice.",order:"Place order (test)",done:"Test order built – in live mode payment and invoicing would follow here.",vat:"VAT-exempt small business, prices include no VAT.",nav:"Shop"},
    de:{shop_eyebrow:"Shop",shop_h2:"Wähle aus den Stücken der Werkstatt",shop_p:"Jedes Stück ist handgemacht, daher ist der Bestand klein und wechselnd.",test:"Testmodus: Der Kauf ist noch nicht aktiv, es erfolgt keine Zahlung und keine echte Bestellung.",all:"Alle",earrings:"Ohrringe",engraved:"Graviert",print3d:"3D-gedruckt",textile:"Genäht & gehäkelt",add:"In den Warenkorb",sold:"Ausverkauft",left:"auf Lager",cart:"Warenkorb",empty:"Dein Warenkorb ist leer.",subtotal:"Zwischensumme",shipping:"Versand",total:"Gesamt",checkout:"Zur Kasse",back:"← Zurück zum Warenkorb",name:"Name",email:"E-Mail",phone:"Telefon",addr:"Lieferadresse",ship:"Versandart",note:"Anmerkung (optional)",terms:"Ich akzeptiere die AGB und die Datenschutzerklärung.",order:"Bestellen (Test)",done:"Testbestellung erstellt – im Live-Betrieb folgen hier Zahlung und Rechnung.",vat:"Kleinunternehmer, Preise ohne MwSt.",nav:"Shop"},
    pl:{shop_eyebrow:"Sklep",shop_h2:"Wybierz coś z naszej pracowni",shop_p:"Każdy przedmiot jest robiony ręcznie, więc zapas jest mały i zmienny.",test:"Tryb testowy: zakupy nie są jeszcze aktywne, nie ma płatności ani prawdziwego zamówienia.",all:"Wszystko",earrings:"Kolczyki",engraved:"Grawerowane",print3d:"Druk 3D",textile:"Szyte i szydełkowe",add:"Do koszyka",sold:"Wyprzedane",left:"szt. w magazynie",cart:"Koszyk",empty:"Twój koszyk jest pusty.",subtotal:"Suma częściowa",shipping:"Wysyłka",total:"Razem",checkout:"Do kasy",back:"← Wróć do koszyka",name:"Imię i nazwisko",email:"E-mail",phone:"Telefon",addr:"Adres dostawy",ship:"Sposób dostawy",note:"Uwagi (opcjonalnie)",terms:"Akceptuję regulamin i politykę prywatności.",order:"Zamawiam (test)",done:"Zamówienie testowe utworzone – w trybie produkcyjnym tu nastąpi płatność i faktura.",vat:"Zwolnienie z VAT, ceny nie zawierają VAT.",nav:"Sklep"},
    sk:{shop_eyebrow:"Obchod",shop_h2:"Vyberte si z kúskov našej dielne",shop_p:"Každý kúsok je ručne vyrobený, preto je zásoba malá a mení sa.",test:"Testovací režim: nákup ešte nie je aktívny, neprebehne platba ani skutočná objednávka.",all:"Všetko",earrings:"Náušnice",engraved:"Gravírované",print3d:"3D tlač",textile:"Šité a háčkované",add:"Do košíka",sold:"Vypredané",left:"ks na sklade",cart:"Košík",empty:"Váš košík je prázdny.",subtotal:"Medzisúčet",shipping:"Doprava",total:"Spolu",checkout:"K pokladni",back:"← Späť do košíka",name:"Meno",email:"E-mail",phone:"Telefón",addr:"Dodacia adresa",ship:"Spôsob dopravy",note:"Poznámka (voliteľné)",terms:"Súhlasím s obchodnými podmienkami a ochranou údajov.",order:"Objednať (test)",done:"Testovacia objednávka vytvorená – naostro by tu nasledovala platba a faktúra.",vat:"Neplatiteľ DPH, ceny sú bez DPH.",nav:"Obchod"},
    cs:{shop_eyebrow:"Obchod",shop_h2:"Vyberte si z kousků naší dílny",shop_p:"Každý kousek je ručně vyrobený, proto je zásoba malá a mění se.",test:"Testovací režim: nákup ještě není aktivní, neproběhne platba ani skutečná objednávka.",all:"Vše",earrings:"Náušnice",engraved:"Gravírované",print3d:"3D tisk",textile:"Šité a háčkované",add:"Do košíku",sold:"Vyprodáno",left:"ks skladem",cart:"Košík",empty:"Váš košík je prázdný.",subtotal:"Mezisoučet",shipping:"Doprava",total:"Celkem",checkout:"K pokladně",back:"← Zpět do košíku",name:"Jméno",email:"E-mail",phone:"Telefon",addr:"Dodací adresa",ship:"Způsob dopravy",note:"Poznámka (volitelné)",terms:"Souhlasím s obchodními podmínkami a ochranou údajů.",order:"Objednat (test)",done:"Testovací objednávka vytvořena – naostro by zde následovala platba a faktura.",vat:"Neplátce DPH, ceny jsou bez DPH.",nav:"Obchod"}
  };
  UI.hu.sold = "Elfogyott";
  if(SHOP_ENABLED){
  const CATS = ['all','earrings','engraved','print3d','textile'];
  let data = { products:[], shipping:[] }, lang = document.documentElement.lang || 'hu', filter = 'all', view = 'cart';
  let cart = {}; try{ cart = JSON.parse(localStorage.getItem('bryelle_cart')) || {}; }catch(e){}
  const $ = id => document.getElementById(id);
  const t = k => (UI[lang] && UI[lang][k]) || UI.hu[k];
  const tr = o => (o && (o[lang] || o.hu)) || '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => new Intl.NumberFormat(lang, { style:'currency', currency:data.currency || 'HUF', maximumFractionDigits:0 }).format(n);
  const save = () => { try{ localStorage.setItem('bryelle_cart', JSON.stringify(cart)); }catch(e){} };
  const byId = id => data.products.find(p => p.id === id);

  function staticTexts(){
    document.querySelectorAll('[data-shop]').forEach(el => el.textContent = t(el.dataset.shop));
    $('shopTest').hidden = !TEST_MODE;
  }
  function renderFilters(){
    const used = new Set(data.products.map(p => p.category));
    $('shopFilters').innerHTML = CATS.filter(c => c === 'all' || used.has(c))
      .map(c => `<button type="button" data-cat="${c}" class="${c === filter ? 'active' : ''}">${esc(t(c))}</button>`).join('');
  }
  function renderGrid(){
    $('shopGrid').innerHTML = data.products.filter(p => filter === 'all' || p.category === filter).map(p => {
      const out = p.stock !== undefined && p.stock <= 0;
      return `<article class="p-card">
        <div class="p-media"><img src="${esc(p.image)}" alt="${esc(tr(p.name))}" loading="lazy"></div>
        <div class="p-body"><h3>${esc(tr(p.name))}</h3><p>${esc(tr(p.desc))}</p>
          ${p.stock > 0 ? `<span class="p-stock">${p.stock} ${esc(t('left'))}</span>` : ''}
          <div class="p-row"><span class="p-price">${money(p.price)}</span>
          <button type="button" class="btn-add" data-add="${esc(p.id)}" ${out ? 'disabled' : ''}>${esc(out ? t('sold') : t('add'))}</button></div>
        </div></article>`;
    }).join('');
  }
  function count(){ return Object.values(cart).reduce((a,b) => a + b, 0); }
  function subtotal(){ return Object.entries(cart).reduce((s,[id,q]) => s + (byId(id) ? byId(id).price * q : 0), 0); }
  function renderCart(){
    $('cartCount').textContent = count() || '';
    const body = $('drawerBody'), foot = $('drawerFoot');
    $('drawerTitle').textContent = t('cart');
    if(view === 'cart'){
      const items = Object.entries(cart).filter(([id]) => byId(id));
      body.innerHTML = items.length ? items.map(([id,q]) => { const p = byId(id); return `<div class="c-item">
          <img src="${esc(p.image)}" alt="">
          <div><div class="c-name">${esc(tr(p.name))}</div>
          <div class="c-qty"><button type="button" data-dec="${esc(id)}" aria-label="−">−</button><span>${q}</span><button type="button" data-inc="${esc(id)}" aria-label="+">+</button></div></div>
          <span class="c-price">${money(p.price * q)}</span></div>`; }).join('') : `<p class="c-empty">${esc(t('empty'))}</p>`;
      foot.innerHTML = items.length ? `<div class="sum-row total"><span>${esc(t('subtotal'))}</span><span>${money(subtotal())}</span></div>
        <small>${esc(t('vat'))}</small><button type="button" class="btn-add" id="toCheckout">${esc(t('checkout'))}</button>` : '';
    } else if(view === 'checkout'){
      body.innerHTML = `<button type="button" class="co-back" id="coBack">${esc(t('back'))}</button>
        <form class="co-form" id="coForm">
          <label for="coName">${esc(t('name'))}</label><input id="coName" required autocomplete="name">
          <label for="coEmail">${esc(t('email'))}</label><input id="coEmail" type="email" required autocomplete="email">
          <label for="coPhone">${esc(t('phone'))}</label><input id="coPhone" type="tel" autocomplete="tel">
          <label for="coShip">${esc(t('ship'))}</label><select id="coShip">${data.shipping.map(s => `<option value="${esc(s.id)}">${esc(tr(s.name))} – ${money(s.price)}</option>`).join('')}</select>
          <label for="coAddr">${esc(t('addr'))}</label><textarea id="coAddr" rows="2" autocomplete="street-address"></textarea>
          <label for="coNote">${esc(t('note'))}</label><textarea id="coNote" rows="2"></textarea>
          <label class="chk"><input type="checkbox" id="coTerms" required> <span>${esc(t('terms'))}</span></label>
        </form>`;
      updateTotals();
      $('coShip').addEventListener('change', updateTotals);
    } else {
      body.innerHTML = `<div class="co-done"><strong>${esc(t('done'))}</strong><pre id="coSummary"></pre></div>`;
      $('coSummary').textContent = lastSummary;
      foot.innerHTML = '';
    }
  }
  function shipPrice(){ const s = data.shipping.find(x => x.id === ($('coShip') || {}).value); return s ? s.price : 0; }
  function updateTotals(){
    $('drawerFoot').innerHTML = `<div class="sum-row"><span>${esc(t('subtotal'))}</span><span>${money(subtotal())}</span></div>
      <div class="sum-row"><span>${esc(t('shipping'))}</span><span>${money(shipPrice())}</span></div>
      <div class="sum-row total"><span>${esc(t('total'))}</span><span>${money(subtotal() + shipPrice())}</span></div>
      <small>${esc(t('vat'))}</small><button type="submit" form="coForm" class="btn-add">${esc(t('order'))}</button>`;
  }
  let lastSummary = '';
  function placeOrder(e){
    e.preventDefault();
    const lines = Object.entries(cart).filter(([id]) => byId(id)).map(([id,q]) => `${q} × ${tr(byId(id).name)}  ${money(byId(id).price * q)}`);
    const ship = data.shipping.find(x => x.id === $('coShip').value);
    lastSummary = [...lines, `${t('shipping')}: ${tr(ship.name)}  ${money(ship.price)}`, `${t('total')}: ${money(subtotal() + ship.price)}`, '', $('coName').value, $('coEmail').value, $('coAddr').value].join('\n');
    // ÉLES MÓDBAN: fetch('/api/checkout', {method:'POST', body: JSON.stringify(order)}) → fizetési oldal → webhook → Számlázz.hu Számla Agent számla
    cart = {}; save(); view = 'done'; renderCart();
  }
  function open(){ document.body.classList.add('drawer-open'); view = 'cart'; renderCart(); }
  function close(){ document.body.classList.remove('drawer-open'); if(view === 'done') view = 'cart'; }
  function renderAll(){ staticTexts(); renderFilters(); renderGrid(); renderCart(); }

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return;
    if(b.dataset.cat){ filter = b.dataset.cat; renderFilters(); renderGrid(); }
    else if(b.dataset.add){ const p = byId(b.dataset.add); const q = (cart[p.id] || 0) + 1; if(p.stock === undefined || q <= p.stock){ cart[p.id] = q; save(); } open(); }
    else if(b.dataset.inc){ const p = byId(b.dataset.inc); if(p.stock === undefined || cart[p.id] < p.stock){ cart[p.id]++; save(); renderCart(); } }
    else if(b.dataset.dec){ cart[b.dataset.dec]--; if(cart[b.dataset.dec] <= 0) delete cart[b.dataset.dec]; save(); renderCart(); }
    else if(b.id === 'cartBtn') open();
    else if(b.id === 'drawerClose') close();
    else if(b.id === 'toCheckout'){ view = 'checkout'; renderCart(); }
    else if(b.id === 'coBack'){ view = 'cart'; renderCart(); }
  });
  document.addEventListener('submit', e => { if(e.target.id === 'coForm') placeOrder(e); });
  $('drawerBg').addEventListener('click', close);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
  document.addEventListener('langchange', e => { lang = e.detail; renderAll(); });

  fetch('products.json').then(r => r.json()).then(d => { data = d; renderAll(); })
    .catch(() => { $('shopGrid').textContent = 'products.json nem tölthető be.'; });
  }
}
