/* My Design – Konzept-Shop. Vanilla JS, Hash-Routing, Warenkorb im localStorage. Keine Daten verlassen den Browser. */
const D = window.MD_DATA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const FREE_SHIP = 69, SHIP_STD = 4.95, SHIP_EXP = 9.95;
const CODES = { TIKTOK20: 0.20, WELCOME10: 0.10 };
const TT = 'https://www.tiktok.com/@khawerklein';

let motion = null;
import('https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm').then(m => { motion = m; animIn(); }).catch(() => {});

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('md_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('md_' + k, JSON.stringify(v)); } catch {} }
};
let lang = store.get('lang', 'de');
let cart = store.get('cart', []).filter(l => D.products.some(p => p.id === l.id && p.price != null));           // [{id,size,color,qty}]
let wish = store.get('wish', []).filter(id => D.products.some(p => p.id === id));
let code = store.get('code', '');

/* ---------- i18n ---------- */
const T = {
  de: {
    top: ['Kostenloser Versand ab 69 €', 'TikTok-Follower: −20 % mit Code TIKTOK20', 'Click & Collect in Essen · Gelsenkirchen · Krefeld', 'Abendkleider ab 48 €', 'Rückgabe kostenlos in jeder Filiale'],
    nav: { new: 'Neu', abend: 'Abendkleider', cocktail: 'Cocktail & Midi', pailletten: 'Pailletten', tops: 'Tops', sale: 'Sale %', stores: 'Filialen' },
    heroK: 'Neue Kollektion · Winter 2026', heroH: 'Abendmode, die <em>auffällt.</em>', heroP: 'Abendkleider, Pailletten und Bandage-Looks aus unseren Filialen im Ruhrgebiet und am Niederrhein – jetzt auch online. Ab 48 €.',
    shopNow: 'Jetzt shoppen', findStore: 'Filiale finden', st1: 'Modelle', st2: 'Filialen', st3: 'TikTok-Follower',
    usp: [['Versand ab 69 € gratis', 'sonst 4,95 € · DHL 2–4 Tage'], ['Click & Collect', 'kostenlos in 3 Filialen'], ['14 Tage Rückgabe', 'auch direkt in der Filiale'], ['Sicher bezahlen', 'PayPal · Klarna · Karte']],
    cats: 'Kategorien', catsP: 'Vom Henna-Abend bis zur Silvesterparty', all: 'Alle ansehen',
    best: 'Bestseller', bestP: 'Die Kleider, nach denen auf TikTok am meisten gefragt wird',
    saleH: 'Reduziert', saleP: 'Solange der Vorrat reicht – vieles nur noch 25 €',
    promoK: 'Nur für unsere Follower', promoH: '20 % extra <em>auf alles.</em>', promoP: 'Danke für 6.000+ Follower! Code im Warenkorb eingeben – gilt auch auf reduzierte Ware.', copy: 'Kopieren', copied: 'Code kopiert',
    occ: 'Wofür suchst du?', occs: [['Hochzeit & Verlobung', 'abend'], ['Abiball', 'abend'], ['Henna-Abend', 'pailletten'], ['Party & Club', 'cocktail'], ['Figurbetont', 'cocktail'], ['Glitzer-Tops', 'tops']],
    storesH: 'Unsere Filialen', storesP: 'Anprobieren, abholen, zurückgeben – in drei Städten', route: 'Route planen', reserve: 'Kleid reservieren',
    ttH: 'Live aus dem Laden', ttP: 'Neue Teile zeigen wir zuerst auf TikTok', follow: 'Folgen auf TikTok',
    newsH: 'Neuheiten zuerst sehen', newsP: '10 % Willkommensrabatt für deinen ersten Einkauf.', newsBtn: 'Anmelden', newsOk: 'Danke! Dein Code: WELCOME10 (Demo)', email: 'Deine E-Mail-Adresse',
    shop: 'Shop', allProducts: 'Alle Produkte', filter: 'Filter', category: 'Kategorie', size: 'Größe', maxPrice: 'Preis bis', onlySale: 'Nur reduzierte Artikel', reset: 'Zurücksetzen', apply: 'Anzeigen',
    sort: { pop: 'Beliebt', asc: 'Preis aufsteigend', desc: 'Preis absteigend', off: 'Höchster Rabatt' }, items: n => `${n} Artikel`, none: 'Keine Artikel gefunden.',
    badge: { sale: 'Sale', best: 'Bestseller', new: 'Neu', soon: 'Bald da' },
    add: 'In den Warenkorb', quick: 'Schnell ansehen', chooseSize: 'Bitte Größe wählen', added: 'Zum Warenkorb hinzugefügt', color: 'Farbe', sizeGuide: 'Größentabelle', qty: 'Menge',
    inStock: 'Auf Lager · Versand in 1–2 Werktagen', preorder: 'Vorbestellung · Lieferung ab Januar 2027', taxIncl: 'inkl. MwSt., zzgl. Versand',
    perks: ['Kostenloser Versand ab 69 €', 'Kostenlose Abholung in Essen, Gelsenkirchen oder Krefeld', '14 Tage Rückgaberecht – auch in der Filiale'],
    desc: 'Beschreibung', mat: 'Material & Pflege', care: 'Handwäsche oder Schonwaschgang 30 °C, nicht in den Trockner, links bügeln.', shipRet: 'Versand & Rückgabe',
    shipTxt: 'DHL Standard 4,95 € (2–4 Werktage), ab 69 € kostenlos. Express 9,95 € (1–2 Werktage). Click & Collect kostenlos. Rückgabe innerhalb von 14 Tagen per Retourenlabel oder in jeder Filiale.',
    related: 'Das könnte dir auch gefallen', reserveStore: 'In Filiale reservieren', reserveH: 'In Filiale reservieren', reserveP: 'Wir legen das Kleid 48 Stunden für dich zurück. Anprobe ohne Kaufpflicht.', reserveOk: 'Reserviert! Wir melden uns per WhatsApp (Demo).', name: 'Name', phone: 'Telefon / WhatsApp', send: 'Reservieren',
    cart: 'Warenkorb', empty: 'Dein Warenkorb ist leer.', toShop: 'Weiter shoppen', subtotal: 'Zwischensumme', shipping: 'Versand', discount: 'Rabatt', total: 'Gesamt', checkout: 'Zur Kasse', remove: 'Entfernen',
    freeLeft: x => `Noch <b>${x}</b> bis zum kostenlosen Versand`, freeOk: '🎉 Du versendest kostenlos!', codePh: 'Rabattcode', redeem: 'Einlösen', codeOk: 'Code aktiviert', codeBad: 'Code ungültig',
    coH: 'Kasse', s1: 'Adresse', s2: 'Versand', s3: 'Zahlung', contact: 'Kontakt & Lieferadresse', first: 'Vorname', last: 'Nachname', street: 'Straße & Hausnummer', zip: 'PLZ', city: 'Stadt', mail: 'E-Mail', next: 'Weiter', back: 'Zurück',
    shipH: 'Versandart', std: 'DHL Standard', stdS: '2–4 Werktage', exp: 'DHL Express', expS: '1–2 Werktage', pick: 'Click & Collect', pickS: 'Abholung ab dem nächsten Werktag', free: 'kostenlos', pickStore: 'Filiale wählen',
    payH: 'Zahlungsart', paypal: 'PayPal', klarna: 'Klarna – Rechnung in 30 Tagen', card: 'Kredit- / Debitkarte', pre: 'Vorkasse / Überweisung', payNote: 'Demo-Shop: Es werden keine Zahlungsdaten abgefragt und keine Daten übertragen.',
    place: 'Zahlungspflichtig bestellen', agb: 'Mit der Bestellung akzeptierst du AGB und Widerrufsbelehrung.', yourOrder: 'Deine Bestellung',
    thanksH: 'Danke für deine Bestellung!', thanksP: n => `Bestellnummer <b>${n}</b>. Im echten Shop kämen jetzt Bestätigung per E-Mail und Sendungsverfolgung. (Demo – es wurde nichts bestellt.)`,
    wishH: 'Merkliste', wishEmpty: 'Noch nichts gemerkt. Tippe auf das Herz bei einem Kleid.',
    searchPh: 'Suche nach Kleid, Farbe, Stoff …',
    f: { shop: 'Shop', help: 'Hilfe', about: 'My Design', ship: 'Versand & Lieferung', ret: 'Rückgabe', sizes: 'Größentabelle', faq: 'FAQ', imp: 'Impressum', priv: 'Datenschutz', agbL: 'AGB', stores: 'Filialen', txt: 'Abendmode & Trends zu fairen Preisen. Seit Jahren im Ruhrgebiet – jetzt auch online.' },
    req: 'Bitte ausfüllen'
  },
  en: {
    top: ['Free shipping from €69', 'TikTok followers: −20% with code TIKTOK20', 'Click & collect in Essen · Gelsenkirchen · Krefeld', 'Evening dresses from €48', 'Free returns in every store'],
    nav: { new: 'New', abend: 'Evening', cocktail: 'Cocktail & midi', pailletten: 'Sequins', tops: 'Tops', sale: 'Sale %', stores: 'Stores' },
    heroK: 'New collection · Winter 2026', heroH: 'Evening wear that <em>turns heads.</em>', heroP: 'Evening gowns, sequins and bodycon looks from our stores in the Ruhr area and Lower Rhine – now online too. From €48.',
    shopNow: 'Shop now', findStore: 'Find a store', st1: 'Styles', st2: 'Stores', st3: 'TikTok followers',
    usp: [['Free shipping from €69', 'otherwise €4.95 · DHL 2–4 days'], ['Click & collect', 'free in 3 stores'], ['14-day returns', 'also in store'], ['Secure payment', 'PayPal · Klarna · card']],
    cats: 'Categories', catsP: 'From henna night to New Year’s party', all: 'View all',
    best: 'Best sellers', bestP: 'The dresses people ask about most on TikTok',
    saleH: 'On sale', saleP: 'While stocks last – lots for just €25',
    promoK: 'Followers only', promoH: '20% extra <em>on everything.</em>', promoP: 'Thanks for 6,000+ followers! Enter the code in your cart – valid on sale items too.', copy: 'Copy', copied: 'Code copied',
    occ: 'What’s the occasion?', occs: [['Wedding & engagement', 'abend'], ['Prom', 'abend'], ['Henna night', 'pailletten'], ['Party & club', 'cocktail'], ['Bodycon', 'cocktail'], ['Sparkle tops', 'tops']],
    storesH: 'Our stores', storesP: 'Try on, pick up, return – in three cities', route: 'Get directions', reserve: 'Reserve a dress',
    ttH: 'Live from the store', ttP: 'We show new pieces on TikTok first', follow: 'Follow on TikTok',
    newsH: 'See new arrivals first', newsP: '10% welcome discount on your first order.', newsBtn: 'Sign up', newsOk: 'Thanks! Your code: WELCOME10 (demo)', email: 'Your email address',
    shop: 'Shop', allProducts: 'All products', filter: 'Filter', category: 'Category', size: 'Size', maxPrice: 'Price up to', onlySale: 'Sale items only', reset: 'Reset', apply: 'Show',
    sort: { pop: 'Popular', asc: 'Price low–high', desc: 'Price high–low', off: 'Biggest discount' }, items: n => `${n} items`, none: 'No items found.',
    badge: { sale: 'Sale', best: 'Best seller', new: 'New', soon: 'Coming soon' },
    add: 'Add to bag', quick: 'Quick view', chooseSize: 'Please choose a size', added: 'Added to bag', color: 'Colour', sizeGuide: 'Size guide', qty: 'Quantity',
    inStock: 'In stock · ships in 1–2 business days', preorder: 'Pre-order · delivery from January 2027', taxIncl: 'incl. VAT, plus shipping',
    perks: ['Free shipping from €69', 'Free pickup in Essen, Gelsenkirchen or Krefeld', '14-day returns – also in store'],
    desc: 'Description', mat: 'Material & care', care: 'Hand wash or gentle cycle 30 °C, do not tumble dry, iron inside out.', shipRet: 'Shipping & returns',
    shipTxt: 'DHL standard €4.95 (2–4 business days), free from €69. Express €9.95 (1–2 days). Click & collect free. Return within 14 days via label or in any store.',
    related: 'You may also like', reserveStore: 'Reserve in store', reserveH: 'Reserve in store', reserveP: 'We hold the dress for 48 hours. Try it on, no obligation.', reserveOk: 'Reserved! We’ll contact you via WhatsApp (demo).', name: 'Name', phone: 'Phone / WhatsApp', send: 'Reserve',
    cart: 'Shopping bag', empty: 'Your bag is empty.', toShop: 'Continue shopping', subtotal: 'Subtotal', shipping: 'Shipping', discount: 'Discount', total: 'Total', checkout: 'Checkout', remove: 'Remove',
    freeLeft: x => `Only <b>${x}</b> to free shipping`, freeOk: '🎉 You get free shipping!', codePh: 'Discount code', redeem: 'Apply', codeOk: 'Code applied', codeBad: 'Invalid code',
    coH: 'Checkout', s1: 'Address', s2: 'Shipping', s3: 'Payment', contact: 'Contact & delivery address', first: 'First name', last: 'Last name', street: 'Street & number', zip: 'Postcode', city: 'City', mail: 'Email', next: 'Continue', back: 'Back',
    shipH: 'Shipping method', std: 'DHL standard', stdS: '2–4 business days', exp: 'DHL express', expS: '1–2 business days', pick: 'Click & collect', pickS: 'Pickup from next business day', free: 'free', pickStore: 'Choose store',
    payH: 'Payment method', paypal: 'PayPal', klarna: 'Klarna – pay in 30 days', card: 'Credit / debit card', pre: 'Bank transfer', payNote: 'Demo shop: no payment details are requested and no data is sent.',
    place: 'Place order', agb: 'By ordering you accept the terms and cancellation policy.', yourOrder: 'Your order',
    thanksH: 'Thank you for your order!', thanksP: n => `Order number <b>${n}</b>. A real shop would now send a confirmation email and tracking. (Demo – nothing was ordered.)`,
    wishH: 'Wishlist', wishEmpty: 'Nothing saved yet. Tap the heart on a dress.',
    searchPh: 'Search dress, colour, fabric …',
    f: { shop: 'Shop', help: 'Help', about: 'My Design', ship: 'Shipping', ret: 'Returns', sizes: 'Size guide', faq: 'FAQ', imp: 'Imprint', priv: 'Privacy', agbL: 'Terms', stores: 'Stores', txt: 'Evening wear & trends at fair prices. A Ruhr-area favourite – now online.' },
    req: 'Required'
  }
};
const t = () => T[lang];
const eur = n => new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(n);
const P = id => D.products.find(p => p.id === id);
const pn = p => p[lang].n;
const catName = id => (D.cats.find(c => c.id === id) || {})[lang] || id;
const offPct = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
const ask = p => p.price == null;
const priceTxt = p => ask(p) ? (lang === 'de' ? 'Preis auf Anfrage' : 'Price on request') : eur(p.price);
const vImg = (p, i = 0) => (p.imgs || [p.img])[i] || p.img;
const cName = (p, i = 0) => (p[lang].c || [])[i] || '';
const artTxt = p => p.art ? `Art.-Nr. ${p.art}` : '';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- icons ---------- */
const I = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><path d="M4 9l1-5h14l1 5M4 9h16v11H4zM9 20v-6h6v6"/></svg>',
  ret: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};

/* ---------- card ---------- */
function card(p) {
  const on = wish.includes(p.id);
  return `<article class="card" data-anim>
    <a href="#/p/${p.id}" class="ph">
      <img src="img/${vImg(p)}.jpg" alt="${esc(pn(p))}" loading="lazy" data-cimg="${p.id}">
      ${p.badge ? `<span class="badge ${p.badge}">${t().badge[p.badge]}${p.badge === 'sale' && p.old ? ' −' + offPct(p) + '%' : ''}</span>` : ''}
    </a>
    <button class="wl ${on ? 'on' : ''}" data-wish="${p.id}" aria-label="Merken">${I.heart}</button>
    <button class="btn white quick" data-quick="${p.id}">${t().quick}</button>
    <a href="#/p/${p.id}"><h3>${esc(pn(p))}</h3></a>
    <div style="font-size:12px;color:var(--mute);letter-spacing:.04em">${artTxt(p)}</div>
    <div class="price"><span class="now ${p.old ? 'red' : ''}">${priceTxt(p)}</span>${p.old ? `<s>${eur(p.old)}</s>` : ''}</div>
    <div class="swatches">${p.colors.map((c, i) => `<i style="background:${c};cursor:pointer" title="${esc(cName(p, i))}" data-sw="${p.id}" data-i="${i}"></i>`).join('')}${p.colors.length > 1 ? `<span style="font-size:12px;color:var(--mute);margin-left:6px">${p.colors.length} ${lang === 'de' ? 'Farben' : 'colours'}</span>` : ''}</div>
  </article>`;
}

/* ---------- views ---------- */
function vHome() {
  const best = D.products.filter(p => !ask(p)).slice(0, 8);
  const sale = D.products.filter(p => p.badge === 'sale').slice(0, 8);
  const tt = [['016', '7699263320599121185', 'Bestseller'], ['028', '7696710701389237536', 'New'], ['064', '7668002404197092640', 'Glitzer'], ['092', '7578665914166447383', '−50 %'], ['036', '7687613301378845984', '30 €'], ['125', '7450651972920773910', '3 Filialen']];
  return `
  <section class="hero">
    <div class="hero-txt">
      <span class="kicker" data-anim>${t().heroK}</span>
      <h1 data-anim>${t().heroH}</h1>
      <p data-anim>${t().heroP}</p>
      <div class="hero-cta" data-anim><a class="btn pink" href="#/shop">${t().shopNow}</a><a class="btn ghost" href="#/filialen">${t().findStore}</a></div>
      <div class="hero-stats" data-anim><div><b>${D.products.length}+</b><span>${t().st1}</span></div><div><b>3</b><span>${t().st2}</span></div><div><b>6.000+</b><span>${t().st3}</span></div></div>
    </div>
    <div class="hero-img">
      <a href="#/p/816002" class="tall tag" data-t="${esc(pn(P('816002')))} · ${priceTxt(P('816002'))}"><img src="img/k11.jpg" alt="${esc(pn(P('816002')))}"></a>
      <a href="#/p/512133?c=1" class="tag" data-t="${priceTxt(P('512133'))}"><img src="img/k19.jpg" alt="${esc(pn(P('512133')))}"></a>
      <a href="#/p/m-888022?c=1" class="tag" data-t="${priceTxt(P('m-888022'))}"><img src="img/k10.jpg" alt="${esc(pn(P('m-888022')))}"></a>
    </div>
  </section>
  <div class="usp">${t().usp.map((u, i) => `<div>${[I.truck, I.shop, I.ret, I.lock][i]}<p style="margin:0"><b>${u[0]}</b><span>${u[1]}</span></p></div>`).join('')}</div>

  <section class="sec wrap">
    <div class="sec-h"><div><h2>${t().cats}</h2><p>${t().catsP}</p></div><a class="link" href="#/shop">${t().all}</a></div>
    <div class="cats">${D.cats.map(c => `<a class="cat" href="#/shop?cat=${c.id}" data-anim><img src="${c.img}" alt="" loading="lazy"><span>${c[lang]}</span></a>`).join('')}</div>
  </section>

  <section class="sec wrap" style="padding-top:0">
    <div class="sec-h"><div><h2>${t().best}</h2><p>${t().bestP}</p></div><a class="link" href="#/shop">${t().all}</a></div>
    <div class="grid">${best.map(card).join('')}</div>
  </section>

  <section class="wrap">
    <div class="promo">
      <div class="promo-txt">
        <span class="kicker">${t().promoK}</span>
        <h2>${t().promoH}</h2>
        <p style="margin:0;color:#ccc">${t().promoP}</p>
        <div class="code">TIKTOK20 <button data-copy="TIKTOK20">${t().copy}</button></div>
        <div><a class="btn pink" href="#/shop?sale=1">${t().saleH} →</a></div>
      </div>
      <div class="promo-img"><img src="img/k18.jpg" alt=""><img src="img/k21.jpg" alt=""><img src="img/k20.jpg" alt=""></div>
    </div>
  </section>

  ${sale.length ? `<section class="sec wrap">
    <div class="sec-h"><div><h2>${t().saleH}</h2><p>${t().saleP}</p></div><a class="link" href="#/shop?sale=1">${t().all}</a></div>
    <div class="grid">${sale.map(card).join('')}</div>
  </section>` : ''}

  <section class="wrap" style="text-align:center">
    <h2 style="font-size:32px;margin-bottom:18px">${t().occ}</h2>
    <div class="occ" style="justify-content:center">${t().occs.map(o => `<a class="chip" href="#/shop?cat=${o[1]}">${o[0]}</a>`).join('')}</div>
  </section>

  <section class="sec wrap">
    <div class="sec-h"><div><h2>${t().storesH}</h2><p>${t().storesP}</p></div><a class="link" href="#/filialen">${t().all}</a></div>
    ${storesGrid()}
  </section>

  <section class="sec wrap" style="padding-top:0">
    <div class="sec-h"><div><h2>${t().ttH}</h2><p>${t().ttP}</p></div><a class="btn" href="${TT}" target="_blank" rel="noopener">${t().follow}</a></div>
    <div class="tt">${tt.map(v => `<a href="${TT}/video/${v[1]}" target="_blank" rel="noopener" data-anim><img src="img/tt_${v[0]}.jpg" alt="" loading="lazy"><span>${v[2]}</span></a>`).join('')}</div>
  </section>

  <section class="wrap" style="padding-bottom:40px">
    <div class="news"><h2 style="font-size:34px">${t().newsH}</h2><p style="color:var(--ink2);margin:8px 0 0">${t().newsP}</p>
      <form id="newsForm"><input type="email" required placeholder="${t().email}" aria-label="${t().email}"><button class="btn pink">${t().newsBtn}</button></form></div>
  </section>`;
}

function storesGrid() {
  return `<div class="stores">${D.stores.map(s => `<div class="store" data-anim>
    <img src="${s.img}" alt="My Design ${s.city}" loading="lazy">
    <div><h3>${s.city}</h3><p>${I.pin.replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;fill:none;stroke:currentColor;stroke-width:2"')} ${s.street}, ${s.zip}</p><p>${s.hours}</p><p style="font-size:13px;color:var(--mute)">${s.note[lang]}</p>
    <div style="display:flex;gap:14px;margin-top:10px"><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent('My Design ' + s.street + ' ' + s.zip)}">${t().route}</a></div></div></div>`).join('')}</div>`;
}

let F = { cat: [], size: null, max: 200, sale: false, sort: 'pop', q: '' };
function vShop(params) {
  F.cat = params.get('cat') ? [params.get('cat')] : [];
  F.sale = params.get('sale') === '1';
  F.q = params.get('q') || '';
  F.size = null; F.max = 200;
  const title = F.sale ? t().saleH : F.cat.length === 1 ? catName(F.cat[0]) : F.q ? `„${esc(F.q)}“` : t().allProducts;
  return `<div class="wrap">
    <div class="crumbs"><a href="#/">Home</a> / <a href="#/shop">${t().shop}</a>${F.cat.length === 1 ? ' / ' + catName(F.cat[0]) : ''}</div>
    <div class="shop">
      <aside class="filters" id="filters">
        <div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:24px">${t().filter}</h3><button class="link" id="fReset">${t().reset}</button></div>
        <h4>${t().category}</h4>
        ${D.cats.map(c => `<label><input type="checkbox" value="${c.id}" data-fcat ${F.cat.includes(c.id) ? 'checked' : ''}> ${c[lang]} <span style="color:var(--mute);margin-left:auto">${D.products.filter(p => p.cat === c.id).length}</span></label>`).join('')}
        <h4>${t().size}</h4>
        <div class="sizes">${[34, 36, 38, 40, 42, 44].map(s => `<button class="sz" data-fsize="${s}">${s}</button>`).join('')}</div>
        <h4>${t().maxPrice}: <span id="maxv">${eur(F.max)}</span></h4>
        <input type="range" class="range" min="10" max="200" step="10" value="${F.max}" id="fMax">
        <h4>Sale</h4>
        <label><input type="checkbox" id="fSale" ${F.sale ? 'checked' : ''}> ${t().onlySale}</label>
        <button class="btn block fclose" style="margin-top:24px" id="fClose">${t().apply}</button>
      </aside>
      <section>
        <div class="shop-top">
          <div><h1>${title}</h1><span id="cnt" style="color:var(--mute);font-size:14px"></span></div>
          <div style="display:flex;gap:8px">
            <button class="btn ghost fbtn" id="fOpen" style="padding:9px 16px">${t().filter}</button>
            <select id="sort" aria-label="Sortierung">${Object.entries(t().sort).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
          </div>
        </div>
        <div class="grid" id="pgrid"></div>
      </section>
    </div></div>`;
}
function renderGrid() {
  let list = D.products.filter(p =>
    (!F.cat.length || F.cat.includes(p.cat)) &&
    (!F.size || p.sizes.includes(F.size)) &&
    p.price <= F.max && (!F.sale || p.old) &&
    (!F.q || (pn(p) + ' ' + p[lang].d + ' ' + catName(p.cat) + ' ' + (p.art || '')).toLowerCase().includes(F.q.toLowerCase())));
  if (F.sort === 'asc') list.sort((a, b) => a.price - b.price);
  if (F.sort === 'desc') list.sort((a, b) => b.price - a.price);
  if (F.sort === 'off') list.sort((a, b) => offPct(b) - offPct(a));
  $('#pgrid').innerHTML = list.length ? list.map(card).join('') : `<div class="empty" style="grid-column:1/-1">${t().none}</div>`;
  $('#cnt').textContent = t().items(list.length);
  animIn();
}
function bindShop() {
  renderGrid();
  $$('[data-fcat]').forEach(i => i.onchange = () => { F.cat = $$('[data-fcat]:checked').map(x => x.value); renderGrid(); });
  $$('[data-fsize]').forEach(b => b.onclick = () => { const s = +b.dataset.fsize; F.size = F.size === s ? null : s; $$('[data-fsize]').forEach(x => x.classList.toggle('on', +x.dataset.fsize === F.size)); renderGrid(); });
  $('#fMax').oninput = e => { F.max = +e.target.value; $('#maxv').textContent = eur(F.max); renderGrid(); };
  $('#fSale').onchange = e => { F.sale = e.target.checked; renderGrid(); };
  $('#sort').onchange = e => { F.sort = e.target.value; renderGrid(); };
  $('#sort').value = F.sort;
  $('#fReset').onclick = () => { location.hash = '#/shop'; };
  $('#fOpen').onclick = () => $('#filters').classList.add('on');
  $('#fClose').onclick = () => $('#filters').classList.remove('on');
}

let sel = { size: null, color: 0, qty: 1 };
function vProduct(id, c0 = 0) {
  const p = P(id);
  if (!p) return `<div class="empty">404</div>`;
  sel = { size: p.sizes.length === 1 ? p.sizes[0] : null, color: Math.min(c0, p.colors.length - 1), qty: 1 };
  const rel = D.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const imgs = [p.img, ...rel.slice(0, 0).map(r => r.img)]; // single real photo per model
  return `<div class="wrap">
    <div class="crumbs"><a href="#/">Home</a> / <a href="#/shop">${t().shop}</a> / <a href="#/shop?cat=${p.cat}">${catName(p.cat)}</a> / ${esc(pn(p))}</div>
    <div class="pdp">
      <div class="gal">
        <div class="mainimg" id="zoom"><img src="img/${vImg(p, sel.color)}.jpg" alt="${esc(pn(p))}">${p.badge ? `<span class="badge ${p.badge}">${t().badge[p.badge]}</span>` : ''}</div>
      </div>
      <div class="pinfo">
        <span class="kicker">${catName(p.cat)} · ${artTxt(p)}</span>
        <h1>${esc(pn(p))}</h1>
        <div class="price"><span class="now ${p.old ? 'red' : ''}">${priceTxt(p)}</span>${p.old ? `<s>${eur(p.old)}</s><span class="off">−${offPct(p)} %</span>` : ''}</div>
        <div class="tax">${t().taxIncl}</div>
        <p style="color:var(--ink2);margin:0">${esc(p[lang].d)}</p>
        <div class="opt"><div class="opt-h"><span>${t().color}: <b id="colName">${esc(cName(p, sel.color))}</b></span></div>
          <div class="colors">${p.colors.map((c, i) => `<button style="background:${c}" data-col="${i}" class="${i === sel.color ? 'on' : ''}" aria-label="${esc(cName(p, i))}" title="${esc(cName(p, i))}"></button>`).join('')}</div>
          ${p.imgs && p.imgs.length > 1 ? `<div style="display:flex;gap:8px;margin-top:10px">${p.imgs.map((im, i) => `<img src="img/${im}.jpg" alt="${esc(cName(p, i))}" data-col="${i}" style="width:54px;height:72px;object-fit:cover;border-radius:6px;cursor:pointer;border:2px solid ${i === sel.color ? 'var(--ink)' : 'transparent'}">`).join('')}</div>` : ''}</div>
        <div class="opt"><div class="opt-h"><span>${t().size}</span><a class="link" href="#/info/groessen">${t().sizeGuide}</a></div>
          <div class="sizes">${p.sizes.map(s => `<button class="sz ${p.sizes.length === 1 ? 'on' : ''}" data-size="${s}">${s}</button>`).join('')}</div></div>
        <div class="opt"><div class="opt-h">${t().qty}</div><div class="qty"><button data-q="-1">−</button><span id="qv">1</span><button data-q="1">+</button></div></div>
        <div class="stock" style="${p.badge === 'soon' ? 'color:var(--gold)' : ''}">${p.badge === 'soon' ? t().preorder : t().inStock}</div>
        <div class="buy"><button class="btn pink" id="addBtn" ${ask(p) ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>${ask(p) ? (lang === 'de' ? 'Preis in der Filiale erfragen' : 'Ask for price in store') : t().add + ' · ' + eur(p.price)}</button><button class="wl ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" style="position:static;width:52px;height:52px">${I.heart}</button></div>
        <button class="btn ghost block" id="resBtn">${I.shop.replace('<svg', '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8"')} ${t().reserveStore}</button>
        <div class="perks">${t().perks.map((x, i) => `<div>${[I.truck, I.shop, I.ret][i]}<span>${x}</span></div>`).join('')}</div>
        <details open><summary>${t().desc}</summary><p>${esc(p[lang].d)}</p></details>
        <details><summary>${t().mat}</summary><p>${esc(p[lang].m)}</p><p>${t().care}</p></details>
        <details><summary>${t().shipRet}</summary><p>${t().shipTxt}</p></details>
      </div>
    </div>
    ${rel.length ? `<section class="sec" style="padding-top:20px"><div class="sec-h"><h2>${t().related}</h2></div><div class="grid">${rel.map(card).join('')}</div></section>` : ''}
  </div>`;
}
function bindProduct(id) {
  const p = P(id); if (!p) return;
  $$('[data-size]').forEach(b => b.onclick = () => { sel.size = isNaN(+b.dataset.size) ? b.dataset.size : +b.dataset.size; $$('[data-size]').forEach(x => x.classList.toggle('on', x === b)); });
  $$('[data-col]').forEach(b => b.onclick = () => { sel.color = +b.dataset.col; $$('[data-col]').forEach(x => { const on = +x.dataset.col === sel.color; if (x.tagName === 'IMG') x.style.borderColor = on ? 'var(--ink)' : 'transparent'; else x.classList.toggle('on', on); }); $('#zoom img').src = `img/${vImg(p, sel.color)}.jpg`; $('#colName').textContent = cName(p, sel.color); });
  $$('[data-q]').forEach(b => b.onclick = () => { sel.qty = Math.max(1, Math.min(9, sel.qty + +b.dataset.q)); $('#qv').textContent = sel.qty; });
  $('#addBtn').onclick = () => {
    if (ask(p)) return;
    if (!sel.size) { toast(t().chooseSize); $('.sizes').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
    addToCart(p.id, sel.size, sel.color, sel.qty);
  };
  $('#resBtn').onclick = () => reserveModal(p);
  const z = $('#zoom'), zi = z.querySelector('img');
  z.onmousemove = e => { const r = z.getBoundingClientRect(); zi.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; zi.style.transform = 'scale(1.8)'; };
  z.onmouseleave = () => { zi.style.transform = ''; };
}

/* ---------- cart ---------- */
function addToCart(id, size, color, qty = 1) {
  const ex = cart.find(l => l.id === id && l.size === size && l.color === color);
  ex ? ex.qty += qty : cart.push({ id, size, color, qty });
  saveCart(); toast('✓ ' + t().added); openDrawer();
}
function saveCart() { store.set('cart', cart); renderBadges(); renderDrawer(); }
function totals(method = 'std') {
  const sub = cart.reduce((s, l) => s + P(l.id).price * l.qty, 0);
  const disc = CODES[code] ? Math.round(sub * CODES[code] * 100) / 100 : 0;
  const after = sub - disc;
  let ship = method === 'pick' ? 0 : method === 'exp' ? SHIP_EXP : (after >= FREE_SHIP || !sub ? 0 : SHIP_STD);
  return { sub, disc, ship, total: after + ship, after };
}
function renderDrawer() {
  const d = $('#drawer'); const tt = totals();
  const left = Math.max(0, FREE_SHIP - tt.after);
  d.innerHTML = `<div class="dr-h"><h3>${t().cart} (${cart.reduce((s, l) => s + l.qty, 0)})</h3><button class="icon-btn" data-close>${I.x}</button></div>
  <div class="dr-b">${cart.length ? `
    <div class="ship-bar">${left > 0 ? t().freeLeft(eur(left)) : t().freeOk}<div class="bar"><i style="width:${Math.min(100, tt.after / FREE_SHIP * 100)}%"></i></div></div>
    ${cart.map((l, i) => { const p = P(l.id); return `<div class="line"><a href="#/p/${p.id}"><img src="img/${vImg(p, l.color)}.jpg" alt=""></a><div><h4>${esc(pn(p))}</h4><small>${t().size}: ${l.size} · ${esc(cName(p, l.color))} <i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.colors[l.color]};border:1px solid #ccc;vertical-align:-1px"></i></small>
      <div style="display:flex;align-items:center;gap:12px;margin-top:8px"><div class="qty"><button data-lq="${i}" data-d="-1">−</button><span>${l.qty}</span><button data-lq="${i}" data-d="1">+</button></div><button class="rm" data-rm="${i}">${t().remove}</button></div></div><b>${eur(p.price * l.qty)}</b></div>`; }).join('')}`
    : `<div class="empty"><p>${t().empty}</p><a class="btn" href="#/shop" data-close>${t().toShop}</a></div>`}</div>
  ${cart.length ? `<div class="dr-f">
    <div class="codebox"><input id="codeIn" placeholder="${t().codePh}" value="${code}"><button id="codeBtn">${t().redeem}</button></div>
    <div class="sum-row"><span>${t().subtotal}</span><span>${eur(tt.sub)}</span></div>
    ${tt.disc ? `<div class="sum-row disc"><span>${t().discount} (${code})</span><span>−${eur(tt.disc)}</span></div>` : ''}
    <div class="sum-row"><span>${t().shipping}</span><span>${tt.ship ? eur(tt.ship) : t().free}</span></div>
    <div class="sum-row big"><span>${t().total}</span><span>${eur(tt.total)}</span></div>
    <a class="btn pink block" href="#/kasse" data-close>${t().checkout}</a>
    <div class="paylogos" style="justify-content:center"><i>PayPal</i><i>Klarna</i><i>VISA</i><i>Mastercard</i><i>Apple Pay</i></div>
  </div>` : ''}`;
  $$('[data-close]', d).forEach(b => b.addEventListener('click', closeAll));
  $$('[data-lq]', d).forEach(b => b.onclick = () => { const l = cart[+b.dataset.lq]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(+b.dataset.lq, 1); saveCart(); });
  $$('[data-rm]', d).forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const cb = $('#codeBtn', d); if (cb) cb.onclick = () => applyCode($('#codeIn', d).value);
}
function applyCode(v) {
  v = (v || '').trim().toUpperCase();
  if (CODES[v]) { code = v; store.set('code', code); toast('✓ ' + t().codeOk + ': −' + CODES[v] * 100 + ' %'); }
  else { code = ''; store.set('code', ''); toast(t().codeBad); }
  renderDrawer(); if (location.hash.startsWith('#/kasse')) route();
}
function renderBadges() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  $('#cartCount').textContent = n; $('#cartCount').classList.toggle('on', n > 0);
  $('#wlCount').textContent = wish.length; $('#wlCount').classList.toggle('on', wish.length > 0);
}

/* ---------- checkout ---------- */
let co = { step: 1, ship: 'std', store: 'gelsenkirchen', pay: 'paypal', addr: {} };
function vCheckout() {
  if (!cart.length) return `<div class="empty" style="padding:100px 20px"><h2>${t().empty}</h2><p><a class="btn" href="#/shop">${t().toShop}</a></p></div>`;
  const tt = totals(co.ship);
  const a = co.addr;
  const fld = (k, lab, type = 'text', cls = '') => `<label class="field ${cls}"><span>${lab}</span><input name="${k}" type="${type}" value="${esc(a[k] || '')}" required></label>`;
  const steps = [t().s1, t().s2, t().s3].map((s, i) => `<span class="${co.step === i + 1 ? 'on' : co.step > i + 1 ? 'done' : ''}"><b>${co.step > i + 1 ? '✓' : i + 1}</b>${s}</span>`).join('<span>—</span>');
  let body = '';
  if (co.step === 1) body = `<form class="box" id="coForm"><h3>${t().contact}</h3><div class="fgrid">
      ${fld('mail', t().mail, 'email', 'full')}${fld('first', t().first)}${fld('last', t().last)}${fld('street', t().street, 'text', 'full')}${fld('zip', t().zip)}${fld('city', t().city)}
      </div><div style="display:flex;justify-content:flex-end;margin-top:18px"><button class="btn pink">${t().next} →</button></div></form>`;
  if (co.step === 2) body = `<div class="box"><h3>${t().shipH}</h3>
      ${[['std', t().std, t().stdS, totals('std').ship], ['exp', t().exp, t().expS, SHIP_EXP], ['pick', t().pick, t().pickS, 0]].map(o => `<label class="radio"><input type="radio" name="ship" value="${o[0]}" ${co.ship === o[0] ? 'checked' : ''}><div><b>${o[1]}</b><small>${o[2]}</small></div><b class="p">${o[3] ? eur(o[3]) : t().free}</b></label>`).join('')}
      ${co.ship === 'pick' ? `<label class="field"><span>${t().pickStore}</span><select id="pickStore">${D.stores.map(s => `<option value="${s.id}" ${co.store === s.id ? 'selected' : ''}>My Design ${s.city} – ${s.street}</option>`).join('')}</select></label>` : ''}
      <div style="display:flex;justify-content:space-between;margin-top:18px"><button class="btn ghost" data-step="1">← ${t().back}</button><button class="btn pink" data-step="3">${t().next} →</button></div></div>`;
  if (co.step === 3) body = `<div class="box"><h3>${t().payH}</h3>
      ${[['paypal', t().paypal, '<i>PayPal</i>'], ['klarna', t().klarna, '<i>Klarna</i>'], ['card', t().card, '<i>VISA</i><i>MC</i><i>Apple Pay</i>'], ['pre', t().pre, '<i>SEPA</i>']].map(o => `<label class="radio"><input type="radio" name="pay" value="${o[0]}" ${co.pay === o[0] ? 'checked' : ''}><div><b>${o[1]}</b></div><span class="paylogos">${o[2]}</span></label>`).join('')}
      <p class="note">🔒 ${t().payNote}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;flex-wrap:wrap"><button class="btn ghost" data-step="2">← ${t().back}</button><button class="btn pink" id="placeBtn">${t().place} · ${eur(tt.total)}</button></div>
      <p style="font-size:12px;color:var(--mute);margin:12px 0 0">${t().agb}</p></div>`;
  return `<div class="wrap"><div class="crumbs"><a href="#/">Home</a> / ${t().coH}</div>
    <div class="co"><div><h1 style="font-size:36px">${t().coH}</h1><div class="steps">${steps}</div>${body}</div>
    <aside class="co-sum"><h3 style="font-size:22px">${t().yourOrder}</h3>
      ${cart.map(l => { const p = P(l.id); return `<div class="mini"><img src="img/${vImg(p, l.color)}.jpg" alt=""><div>${esc(pn(p))}<br><small style="color:var(--mute)">${t().size} ${l.size} · ×${l.qty}</small></div><b>${eur(p.price * l.qty)}</b></div>`; }).join('')}
      <div class="codebox"><input id="codeIn2" placeholder="${t().codePh}" value="${code}"><button id="codeBtn2">${t().redeem}</button></div>
      <div class="sum-row"><span>${t().subtotal}</span><span>${eur(tt.sub)}</span></div>
      ${tt.disc ? `<div class="sum-row disc"><span>${t().discount} (${code})</span><span>−${eur(tt.disc)}</span></div>` : ''}
      <div class="sum-row"><span>${t().shipping}</span><span>${tt.ship ? eur(tt.ship) : t().free}</span></div>
      <div class="sum-row big"><span>${t().total}</span><span>${eur(tt.total)}</span></div>
      <small style="color:var(--mute)">${t().taxIncl.split(',')[0]} (${eur(tt.total - tt.total / 1.19)} MwSt.)</small>
    </aside></div></div>`;
}
function bindCheckout() {
  const f = $('#coForm');
  if (f) f.onsubmit = e => {
    e.preventDefault(); let ok = true;
    $$('input', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.name === 'zip' && !/^\d{5}$/.test(i.value.trim())); i.closest('.field').classList.toggle('err', bad); if (bad) ok = false; co.addr[i.name] = i.value; });
    if (!ok) { toast(t().req); return; }
    co.step = 2; route(); scrollTo(0, 0);
  };
  $$('[data-step]').forEach(b => b.onclick = () => { co.step = +b.dataset.step; route(); scrollTo(0, 0); });
  $$('input[name=ship]').forEach(r => r.onchange = () => { co.ship = r.value; route(); });
  $$('input[name=pay]').forEach(r => r.onchange = () => { co.pay = r.value; });
  const ps = $('#pickStore'); if (ps) ps.onchange = () => co.store = ps.value;
  const cb = $('#codeBtn2'); if (cb) cb.onclick = () => applyCode($('#codeIn2').value);
  const pb = $('#placeBtn'); if (pb) pb.onclick = () => {
    const no = 'MD-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 89999);
    cart = []; code = ''; store.set('code', ''); saveCart(); co = { step: 1, ship: 'std', store: 'gelsenkirchen', pay: 'paypal', addr: {} };
    location.hash = '#/danke/' + no;
  };
}

/* ---------- other views ---------- */
const vThanks = no => `<div class="thanks"><div class="ok">✓</div><h1 style="font-size:40px">${t().thanksH}</h1><p style="color:var(--ink2)">${t().thanksP(esc(no))}</p><a class="btn pink" href="#/shop">${t().toShop}</a></div>`;
const vWish = () => `<div class="wrap"><div class="crumbs"><a href="#/">Home</a> / ${t().wishH}</div><h1 style="font-size:36px;margin:16px 0 24px">${t().wishH}</h1>
  ${wish.length ? `<div class="grid">${wish.map(P).filter(Boolean).map(card).join('')}</div>` : `<div class="empty">${t().wishEmpty}<p><a class="btn" href="#/shop">${t().toShop}</a></p></div>`}<div style="height:60px"></div></div>`;
const vStores = () => `<div class="wrap"><div class="crumbs"><a href="#/">Home</a> / ${t().storesH}</div><div class="sec" style="padding-top:20px"><div class="sec-h"><div><h1 style="font-size:42px">${t().storesH}</h1><p>${t().storesP}</p></div></div>${storesGrid()}
  <p class="note" style="margin-top:20px">${lang === 'de' ? 'Öffnungszeiten im Konzept angenommen – vor Livegang bitte bestätigen.' : 'Opening hours assumed for the concept – please confirm before launch.'}</p></div></div>`;

const INFO = {
  versand: { de: ['Versand & Lieferung', `<table><tr><th>Versandart</th><th>Lieferzeit</th><th>Kosten</th></tr><tr><td>DHL Standard</td><td>2–4 Werktage</td><td>4,95 € · ab 69 € kostenlos</td></tr><tr><td>DHL Express</td><td>1–2 Werktage</td><td>9,95 €</td></tr><tr><td>Click & Collect (Essen, Gelsenkirchen, Krefeld)</td><td>ab nächstem Werktag</td><td>kostenlos</td></tr></table><p>Wir liefern innerhalb Deutschlands. Lieferung nach Österreich, Niederlande und Belgien: 9,95 €, 3–6 Werktage.</p><h2>Rückgabe</h2><p>Du hast 14 Tage Widerrufsrecht ab Erhalt der Ware. Rücksendung per beigelegtem DHL-Retourenlabel (3,95 €, wird bei Umtausch erstattet) oder kostenlos in jeder Filiale. Die Erstattung erfolgt innerhalb von 14 Tagen über die ursprüngliche Zahlungsart.</p><p>Bitte Kleider ungetragen, mit Etikett und Originalverpackung zurücksenden.</p>`],
             en: ['Shipping & delivery', `<table><tr><th>Method</th><th>Delivery</th><th>Cost</th></tr><tr><td>DHL standard</td><td>2–4 business days</td><td>€4.95 · free from €69</td></tr><tr><td>DHL express</td><td>1–2 business days</td><td>€9.95</td></tr><tr><td>Click & collect</td><td>from next business day</td><td>free</td></tr></table><p>We ship within Germany; Austria, Netherlands and Belgium €9.95, 3–6 days.</p><h2>Returns</h2><p>14-day right of withdrawal from receipt. Return with the enclosed DHL label (€3.95, refunded on exchange) or free in any store. Refunds within 14 days to the original payment method.</p>`] },
  groessen: { de: ['Größentabelle', `<p>Unsere Kleider fallen normal aus. Bei Bandage-Kleidern empfehlen wir bei Unsicherheit die größere Größe.</p><table><tr><th>DE</th><th>International</th><th>Brust (cm)</th><th>Taille (cm)</th><th>Hüfte (cm)</th></tr><tr><td>34</td><td>XS</td><td>80–84</td><td>62–66</td><td>88–92</td></tr><tr><td>36</td><td>S</td><td>84–88</td><td>66–70</td><td>92–96</td></tr><tr><td>38</td><td>M</td><td>88–92</td><td>70–74</td><td>96–100</td></tr><tr><td>40</td><td>L</td><td>92–96</td><td>74–78</td><td>100–104</td></tr><tr><td>42</td><td>XL</td><td>96–102</td><td>78–84</td><td>104–110</td></tr><tr><td>44</td><td>XXL</td><td>102–108</td><td>84–90</td><td>110–116</td></tr></table><p>Unsicher? Komm zur Anprobe in eine unserer Filialen oder schreib uns auf WhatsApp.</p>`],
              en: ['Size guide', `<p>Our dresses fit true to size. For bandage dresses we recommend sizing up if unsure.</p><table><tr><th>DE</th><th>Intl.</th><th>Bust (cm)</th><th>Waist (cm)</th><th>Hips (cm)</th></tr><tr><td>34</td><td>XS</td><td>80–84</td><td>62–66</td><td>88–92</td></tr><tr><td>36</td><td>S</td><td>84–88</td><td>66–70</td><td>92–96</td></tr><tr><td>38</td><td>M</td><td>88–92</td><td>70–74</td><td>96–100</td></tr><tr><td>40</td><td>L</td><td>92–96</td><td>74–78</td><td>100–104</td></tr><tr><td>42</td><td>XL</td><td>96–102</td><td>78–84</td><td>104–110</td></tr><tr><td>44</td><td>XXL</td><td>102–108</td><td>84–90</td><td>110–116</td></tr></table>`] },
  faq: { de: ['Häufige Fragen', `<details open><summary>Kann ich ein Kleid vor dem Kauf anprobieren?</summary><p>Ja – reserviere es online mit „In Filiale reservieren“. Wir legen es 48 Stunden in Essen, Gelsenkirchen oder Krefeld für dich zurück.</p></details><details><summary>Gilt der TikTok-Code auch auf Sale-Artikel?</summary><p>Ja, TIKTOK20 gilt auf das gesamte Sortiment, auch auf reduzierte Ware. Nicht mit anderen Codes kombinierbar.</p></details><details><summary>Kann ich in Raten zahlen?</summary><p>Mit Klarna zahlst du bequem in 30 Tagen oder in 3 Raten.</p></details><details><summary>Habt ihr größere Größen?</summary><p>Viele Modelle gibt es bis Größe 44, ausgewählte bis 48 – in den Filialen ist die Auswahl am größten.</p></details><details><summary>Bietet ihr Änderungen an?</summary><p>Kürzen und Anpassen vermitteln wir in der Filiale an unsere Partner-Schneiderei.</p></details>`],
         en: ['FAQ', `<details open><summary>Can I try a dress on before buying?</summary><p>Yes – use “Reserve in store”. We hold it 48 hours in Essen, Gelsenkirchen or Krefeld.</p></details><details><summary>Is the TikTok code valid on sale items?</summary><p>Yes, TIKTOK20 applies to everything, including sale. Not combinable with other codes.</p></details><details><summary>Can I pay in instalments?</summary><p>With Klarna you can pay in 30 days or in 3 instalments.</p></details><details><summary>Do you offer alterations?</summary><p>We arrange hemming and fitting with our partner tailor in store.</p></details>`] },
  impressum: { de: ['Impressum', `<p class="note">Platzhalter – im Konzept noch nicht befüllt. Vor Livegang: Inhaber/Firma, Anschrift, Kontakt, USt-IdNr., Handelsregister (falls vorhanden), OS-Plattform-Hinweis.</p><p>My Design<br>Sellhorststr. 1–3<br>45878 Gelsenkirchen</p>`], en: ['Imprint', `<p class="note">Placeholder – to be completed before launch.</p><p>My Design<br>Sellhorststr. 1–3<br>45878 Gelsenkirchen</p>`] },
  datenschutz: { de: ['Datenschutz', `<p class="note">Platzhalter. Dieser Konzept-Shop speichert Warenkorb, Merkliste und Sprache nur lokal in deinem Browser (localStorage). Es werden keine Formulardaten übertragen, keine Cookies gesetzt und kein Tracking verwendet. Schriftarten werden von Google Fonts geladen.</p>`], en: ['Privacy', `<p class="note">Placeholder. This concept shop stores bag, wishlist and language only locally in your browser. No form data is transmitted, no cookies, no tracking. Fonts are loaded from Google Fonts.</p>`] },
  agb: { de: ['AGB', `<p class="note">Platzhalter – AGB und Widerrufsbelehrung werden vor Livegang ergänzt.</p>`], en: ['Terms', `<p class="note">Placeholder – terms and cancellation policy to be added before launch.</p>`] }
};
const vInfo = k => { const i = (INFO[k] || INFO.faq)[lang]; return `<div class="info"><div class="crumbs" style="padding-top:0"><a href="#/">Home</a> / ${i[0]}</div><h1 style="margin-top:14px">${i[0]}</h1>${i[1]}</div>`; };

/* ---------- modals, search, toast ---------- */
function reserveModal(p) {
  const m = $('#modal');
  m.innerHTML = `<div class="modal-c"><button class="icon-btn modal-x" data-mx>${I.x}</button><h3>${t().reserveH}</h3>
    <div class="mini" style="margin-bottom:14px"><img src="img/${vImg(p, sel.color)}.jpg" alt=""><div><b>${esc(pn(p))}</b><br><small>${artTxt(p)} · ${esc(cName(p, sel.color))}</small><br>${priceTxt(p)}</div></div>
    <p style="color:var(--ink2);font-size:14px">${t().reserveP}</p>
    <form id="resForm" style="display:grid;gap:12px">
      ${D.stores.map((s, i) => `<label class="radio" style="margin:0"><input type="radio" name="st" value="${s.id}" ${i === 1 ? 'checked' : ''}><div><b>${s.city}</b><small>${s.street} · ${s.hours}</small></div></label>`).join('')}
      <div class="sizes">${p.sizes.map(s => `<button type="button" class="sz" data-rs="${s}">${s}</button>`).join('')}</div>
      <label class="field"><span>${t().name}</span><input required></label>
      <label class="field"><span>${t().phone}</span><input type="tel" required></label>
      <button class="btn pink">${t().send}</button>
      <p class="note" style="margin:0">${t().payNote.split(':')[0]}: ${lang === 'de' ? 'Es werden keine Daten gesendet.' : 'No data is sent.'}</p>
    </form></div>`;
  m.classList.add('on');
  $$('[data-rs]', m).forEach(b => b.onclick = () => $$('[data-rs]', m).forEach(x => x.classList.toggle('on', x === b)));
  $('[data-mx]', m).onclick = () => m.classList.remove('on');
  m.onclick = e => { if (e.target === m) m.classList.remove('on'); };
  $('#resForm').onsubmit = e => { e.preventDefault(); m.classList.remove('on'); toast('✓ ' + t().reserveOk); };
}
function quickView(id) {
  const p = P(id), m = $('#modal');
  m.innerHTML = `<div class="modal-c" style="max-width:760px"><button class="icon-btn modal-x" data-mx>${I.x}</button>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px" class="qv">
      <img src="img/${p.img}.jpg" alt="" style="border-radius:12px;aspect-ratio:3/4;object-fit:cover">
      <div><span class="kicker">${catName(p.cat)} · ${artTxt(p)}</span><h3 style="margin:6px 0 10px">${esc(pn(p))}</h3>
        <div class="price" style="font-size:22px"><span class="now ${p.old ? 'red' : ''}">${priceTxt(p)}</span>${p.old ? `<s>${eur(p.old)}</s>` : ''}</div>
        <p style="color:var(--ink2);font-size:14px">${esc(p[lang].d)}</p>
        <div class="sizes" style="margin:14px 0">${p.sizes.map(s => `<button class="sz ${p.sizes.length === 1 ? 'on' : ''}" data-qs="${s}">${s}</button>`).join('')}</div>
        ${ask(p) ? `<a class="btn pink block" href="#/p/${p.id}" data-mx3>${lang === 'de' ? 'In Filiale reservieren' : 'Reserve in store'}</a>` : `<button class="btn pink block" id="qAdd">${t().add}</button>`}
        <p style="text-align:center;margin:12px 0 0"><a class="link" href="#/p/${p.id}" data-mx2>Details →</a></p></div></div></div>`;
  m.classList.add('on');
  let s = p.sizes.length === 1 ? p.sizes[0] : null;
  $$('[data-qs]', m).forEach(b => b.onclick = () => { s = isNaN(+b.dataset.qs) ? b.dataset.qs : +b.dataset.qs; $$('[data-qs]', m).forEach(x => x.classList.toggle('on', x === b)); });
  if (ask(p)) { $('[data-mx3]', m).onclick = () => m.classList.remove('on'); } else $('#qAdd').onclick = () => { if (!s) return toast(t().chooseSize); m.classList.remove('on'); addToCart(p.id, s, 0, 1); };
  $('[data-mx]', m).onclick = () => m.classList.remove('on');
  $('[data-mx2]', m).onclick = () => m.classList.remove('on');
  m.onclick = e => { if (e.target === m) m.classList.remove('on'); };
}
let toastT;
function toast(msg) { const el = $('#toast'); el.innerHTML = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400); }
function openDrawer() { renderDrawer(); $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); }
function closeAll() { ['#drawer', '#mnav', '#scrim', '#search'].forEach(s => $(s).classList.remove('on')); }
function doSearch(q) {
  const r = $('#searchRes'); q = q.trim().toLowerCase();
  if (!q) { r.innerHTML = ''; return; }
  const list = D.products.filter(p => (pn(p) + ' ' + p[lang].d + ' ' + catName(p.cat) + ' ' + (p.art || '')).toLowerCase().includes(q)).slice(0, 8);
  r.innerHTML = list.length ? list.map(p => `<a href="#/p/${p.id}" data-close><img src="img/${p.img}.jpg" alt="" style="border-radius:10px;aspect-ratio:3/4;object-fit:cover"><div style="font-size:13px;font-weight:600;margin-top:6px">${esc(pn(p))}</div><div style="font-size:13px">${priceTxt(p)}</div></a>`).join('') + `<a class="link" href="#/shop?q=${encodeURIComponent(q)}" data-close style="grid-column:1/-1">${t().all} →</a>` : `<p style="grid-column:1/-1;color:var(--mute)">${t().none}</p>`;
  $$('[data-close]', r).forEach(a => a.addEventListener('click', closeAll));
}

/* ---------- chrome ---------- */
function renderChrome() {
  document.documentElement.lang = lang;
  { const m = t().top.join(' &nbsp;&nbsp;✦&nbsp;&nbsp; ') + ' &nbsp;&nbsp;✦&nbsp;&nbsp; '; $('#topbar').innerHTML = `<span>${m}${m}</span>`; }
  const n = t().nav;
  const links = [['#/shop?sale=0&new=1', n.new, ''], ['#/shop?cat=abend', n.abend, 'abend'], ['#/shop?cat=cocktail', n.cocktail, 'cocktail'], ['#/shop?cat=pailletten', n.pailletten, 'pailletten'], ['#/shop?cat=tops', n.tops, 'tops'], ['#/shop?sale=1', n.sale, 'sale'], ['#/filialen', n.stores, 'stores']];
  links[0][0] = '#/shop';
  $('#mainnav').innerHTML = links.map(l => `<a href="${l[0]}" class="${l[2] === 'sale' ? 'sale' : ''}" data-k="${l[2]}">${l[1]}</a>`).join('');
  $('#mnav').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><img src="logo.svg" alt="My Design" style="height:30px"><button class="icon-btn" data-close>${I.x}</button></div>` + links.map(l => `<a href="${l[0]}" data-close>${l[1]}</a>`).join('') + `<a href="#/merkliste" data-close>${t().wishH}</a><div class="lang" style="margin:16px 0 0;width:max-content"><button data-l="de" class="${lang === 'de' ? 'on' : ''}">DE</button><button data-l="en" class="${lang === 'en' ? 'on' : ''}">EN</button></div>`;
  $$('#mnav [data-close]').forEach(a => a.addEventListener('click', closeAll));
  $$('[data-l]').forEach(b => { b.classList.toggle('on', b.dataset.l === lang); b.onclick = () => { lang = b.dataset.l; store.set('lang', lang); renderChrome(); route(); renderDrawer(); }; });
  $('#searchInput').placeholder = t().searchPh;
  const f = t().f;
  $('#footer').innerHTML = `<div class="wrap"><div class="ftr-g">
    <div><span class="logo-w"><img src="logo.svg" alt="My Design"></span><p style="font-size:14px;max-width:300px">${f.txt}</p>
      <div class="soc"><a href="${TT}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a></div></div>
    <div><h4>${f.shop}</h4>${D.cats.map(c => `<a href="#/shop?cat=${c.id}">${c[lang]}</a>`).join('')}<a href="#/shop?sale=1">Sale %</a></div>
    <div><h4>${f.help}</h4><a href="#/info/versand">${f.ship}</a><a href="#/info/versand">${f.ret}</a><a href="#/info/groessen">${f.sizes}</a><a href="#/info/faq">${f.faq}</a></div>
    <div><h4>${f.stores}</h4>${D.stores.map(s => `<a href="#/filialen">${s.city} · ${s.street}</a>`).join('')}</div>
  </div>
  <div class="ftr-b"><span>© 2026 My Design · ${lang === 'de' ? 'Konzept & Umsetzung' : 'Concept & build'}: <a href="https://d-bridge.eu" target="_blank" rel="noopener" style="display:inline;color:#ccc">D-Bridge e.V.</a></span>
    <span><a href="#/info/impressum" style="display:inline">${f.imp}</a> · <a href="#/info/datenschutz" style="display:inline">${f.priv}</a> · <a href="#/info/agb" style="display:inline">${f.agbL}</a></span>
    <span class="paylogos"><i>PayPal</i><i>Klarna</i><i>VISA</i><i>MC</i><i>DHL</i></span></div></div>`;
  renderBadges();
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1) || '/';
  const [path, qs] = h.split('?');
  const params = new URLSearchParams(qs || '');
  const parts = path.split('/').filter(Boolean);
  const app = $('#app');
  let bind = null;
  if (!parts.length) app.innerHTML = vHome(), bind = bindHome;
  else if (parts[0] === 'shop') app.innerHTML = vShop(params), bind = bindShop;
  else if (parts[0] === 'p') app.innerHTML = vProduct(parts[1], +params.get('c') || 0), bind = () => bindProduct(parts[1]);
  else if (parts[0] === 'kasse') app.innerHTML = vCheckout(), bind = bindCheckout;
  else if (parts[0] === 'danke') app.innerHTML = vThanks(parts[1] || '');
  else if (parts[0] === 'merkliste') app.innerHTML = vWish();
  else if (parts[0] === 'filialen') app.innerHTML = vStores();
  else if (parts[0] === 'info') app.innerHTML = vInfo(parts[1]);
  else app.innerHTML = vHome(), bind = bindHome;
  bind && bind();
  $$('#mainnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  animIn();
}
function bindHome() {
  const nf = $('#newsForm'); if (nf) nf.onsubmit = e => { e.preventDefault(); nf.reset(); toast(t().newsOk); };
}
function animIn() {
  if (!motion) return;
  const els = $$('#app [data-anim]').filter(e => !e.dataset.done);
  els.forEach(e => e.dataset.done = 1);
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { animate, stagger, inView } = motion;
  inView(els, info => {
    const el = info.target || info;
    const a = animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: .5, easing: [.2, .8, .2, 1] });
    // Sicherheitsnetz: falls der Browser Animationen drosselt, Endzustand erzwingen
    setTimeout(() => { try { a.complete(); } catch { } el.style.opacity = ''; el.style.transform = ''; }, 900);
  }, { margin: '0px 0px -40px 0px' });
}

/* ---------- global events ---------- */
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wish]');
  if (w) { e.preventDefault(); const id = w.dataset.wish; wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; store.set('wish', wish); $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('on', wish.includes(id))); renderBadges(); toast(wish.includes(id) ? '♥ ' + t().wishH : '♡'); return; }
  const sw = e.target.closest('[data-sw]'); if (sw) { const p = P(sw.dataset.sw), im = sw.closest('.card').querySelector('[data-cimg]'); im.src = `img/${vImg(p, +sw.dataset.i)}.jpg`; sw.closest('.card').querySelector('a.ph').href = `#/p/${p.id}?c=${sw.dataset.i}`; return; }
  const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); quickView(q.dataset.quick); return; }
  const c = e.target.closest('[data-copy]'); if (c) { navigator.clipboard?.writeText(c.dataset.copy).catch(() => {}); applyCode(c.dataset.copy); toast('✓ ' + t().copied + ' · ' + t().codeOk); }
});
$('#cartBtn').onclick = openDrawer;
$('#scrim').onclick = closeAll;
$('#burger').onclick = () => { $('#mnav').classList.add('on'); $('#scrim').classList.add('on'); };
$('#searchBtn').onclick = () => { $('#search').classList.add('on'); $('#scrim').classList.add('on'); setTimeout(() => $('#searchInput').focus(), 200); };
$('#searchClose').onclick = closeAll;
$('#searchInput').oninput = e => doSearch(e.target.value);
$('#searchInput').onkeydown = e => { if (e.key === 'Enter' && e.target.value.trim()) { location.hash = '#/shop?q=' + encodeURIComponent(e.target.value.trim()); closeAll(); } };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); $('#modal').classList.remove('on'); } });
window.addEventListener('hashchange', () => { route(); closeAll(); $('#modal').classList.remove('on'); if (!location.hash.startsWith('#/shop')) scrollTo({ top: 0 }); else scrollTo({ top: 0 }); });

renderChrome(); route(); renderDrawer();
