/* My Design – Produktdaten (Konzept). Preise orientieren sich an den Angeboten aus dem TikTok-Kanal @khawerklein. */
window.MD_DATA = {
  stores: [
    { id: 'essen', city: 'Essen', street: 'Limbecker Str. 14–16', zip: '45127 Essen', img: 'img/p125.jpg',
      hours: 'Mo–Sa 10:00–20:00', note: { de: 'Direkt in der Fußgängerzone, nahe Limbecker Platz', en: 'Right in the pedestrian zone near Limbecker Platz' } },
    { id: 'gelsenkirchen', city: 'Gelsenkirchen', street: 'Sellhorststr. 1–3', zip: '45878 Gelsenkirchen', img: 'img/p114.jpg',
      hours: 'Mo–Sa 10:00–19:00', note: { de: 'Stammhaus – hier entstehen die TikTok-Videos', en: 'Flagship – where the TikTok videos are made' } },
    { id: 'krefeld', city: 'Krefeld', street: 'Hochstr. 124–126', zip: '47798 Krefeld', img: 'img/p116.jpg',
      hours: 'Mo–Sa 10:00–19:00', note: { de: 'Mitten auf der Krefelder Hochstraße', en: 'In the middle of Krefeld’s Hochstraße' } }
  ],
  cats: [
    { id: 'abend', de: 'Abendkleider', en: 'Evening gowns', img: 'img/k04.jpg' },
    { id: 'pailletten', de: 'Pailletten & Glitzer', en: 'Sequins & sparkle', img: 'img/k19.jpg' },
    { id: 'cocktail', de: 'Cocktail & Midi', en: 'Cocktail & midi', img: 'img/k12.jpg' },
    { id: 'tops', de: 'Tops', en: 'Tops', img: 'img/k01.jpg' }
  ],
  // price = Einkaufspreis laut Liste × 2 (Stand 14.12.2026); null = nicht auf der Liste → Preis auf Anfrage
  // 1 Artikel = 1 Produkt, Farben = Varianten (imgs/colors/c gleiche Reihenfolge)
  // price = Einkaufspreis laut Liste × 2 (Stand 14.12.2026); null = nicht auf der Liste → Preis auf Anfrage
  products: [
    { id: '512109', art: '512109', img: 'k04', imgs: ["k04", "k05", "k06"], cat: 'abend', price: 76, colors: ["#0f5a45", "#9ec3ea", "#e3c4b2"], sizes: [34,36,38,40,42,44],
      de: { n: "Spitzen-Abendkleid mit Beinschlitz", c: ["Smaragd", "Hellblau", "Champagner"], d: "Abendkleid mit Spitze und Glitzer, Spaghettiträger und Beinschlitz.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Lace evening gown with slit", c: ["Emerald", "Light blue", "Champagne"], d: "Evening gown with lace and glitter, spaghetti straps and leg slit.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: 'm-888022', art: 'M-888022', img: 'k07', imgs: ["k07", "k10"], cat: 'abend', price: 132, colors: ["#123f35", "#9b1324"], sizes: [34,36,38,40,42,44],
      de: { n: "Cape-Abendkleid", c: ["Dunkelgrün", "Rot"], d: "Bodenlanges Kleid mit Cape-Ärmeln und Stickerei am Ausschnitt.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Cape evening gown", c: ["Dark green", "Red"], d: "Floor-length gown with cape sleeves and embroidered neckline.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '512319', art: '512319', img: 'k09', imgs: ["k09"], cat: 'abend', price: 48, colors: ["#111111"], sizes: [34,36,38,40,42,44],
      de: { n: "One-Shoulder-Kleid mit Federn", c: ["Schwarz"], d: "One-Shoulder-Kleid mit Pailletten-Oberteil, Federbesatz und Beinschlitz.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "One-shoulder gown with feathers", c: ["Black"], d: "One-shoulder gown with sequin bodice, feather trim and leg slit.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '816002', art: '816002', img: 'k11', imgs: ["k11"], cat: 'abend', price: 156, colors: ["#8a1430"], sizes: [34,36,38,40,42,44],
      de: { n: "Meerjungfrau-Kleid mit Tüll", c: ["Bordeaux"], d: "Schulterfreies Meerjungfrau-Kleid mit Tüllvolants und Glitzergürtel.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Mermaid gown with tulle", c: ["Burgundy"], d: "Off-shoulder mermaid gown with tulle ruffles and sparkle belt.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '603719', art: '603719', img: 'k12', imgs: ["k12", "k13"], cat: 'cocktail', price: 48, colors: ["#c48a62", "#14523d"], sizes: [34,36,38,40,42,44],
      de: { n: "Gerafftes Midikleid", c: ["Camel", "Grün"], d: "Figurbetontes, gerafftes Midikleid mit Spaghettiträgern.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Ruched midi dress", c: ["Camel", "Green"], d: "Figure-hugging ruched midi dress with spaghetti straps.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '861002', art: '861002', img: 'k14', imgs: ["k14", "k15", "k17"], cat: 'abend', price: 116, colors: ["#7a1d4f", "#e6b8b4", "#1d2747"], sizes: [34,36,38,40,42,44],
      de: { n: "Chiffon-Abendkleid mit Strass", c: ["Beere", "Rosé", "Navy"], d: "Chiffon-Abendkleid mit Strass-Oberteil und V-Ausschnitt.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Chiffon gown with rhinestones", c: ["Berry", "Rosé", "Navy"], d: "Chiffon evening gown with rhinestone bodice and V-neck.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '512133', art: '512133', img: 'k18', imgs: ["k18", "k19", "k20"], cat: 'pailletten', price: 76, colors: ["#1a1a1a", "#c8165f", "#2f7fc6"], sizes: [34,36,38,40,42,44],
      de: { n: "Pailletten-Corsagenkleid", c: ["Schwarz-Gold", "Pink", "Blau"], d: "Trägerloses Corsagenkleid mit Farbverlauf-Pailletten und Beinschlitz.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Sequin corset gown", c: ["Black & gold", "Pink", "Blue"], d: "Strapless corset gown with ombré sequins and leg slit.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '512160', art: '512160', img: 'k21', imgs: ["k21", "k22"], cat: 'abend', price: 90, colors: ["#a9cfee", "#efb4b8"], sizes: [34,36,38,40,42,44],
      de: { n: "Perlen-Abendkleid mit Stehkragen", c: ["Hellblau", "Rosa"], d: "Langärmeliges Kleid mit Perlen- und Strass-Oberteil, Stehkragen und Beinschlitz.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Pearl-embellished high-neck gown", c: ["Light blue", "Pink"], d: "Long-sleeve gown with pearl and rhinestone bodice, high neck and leg slit.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '892102', art: '892102', img: 'k01', imgs: ["k01", "k16"], cat: 'tops', price: null, colors: ["#f4b8c8", "#e0289a"], sizes: ['One Size'],
      de: { n: "Perlen-Fransen-Top", c: ["Rosa", "Fuchsia"], d: "Bustier-Top mit Perlenfransen – Hingucker zu weißer Hose oder Rock.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Beaded fringe top", c: ["Pink", "Fuchsia"], d: "Bustier top with beaded fringe – a statement with white trousers or a skirt.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '890600', art: '890600', img: 'k02', imgs: ["k02", "k08"], cat: 'pailletten', price: null, colors: ["#1c2340", "#3f6f9e"], sizes: [34,36,38,40,42,44],
      de: { n: "Pailletten-Kleid trägerlos", c: ["Navy", "Jeansblau"], d: "Trägerloses Pailletten-Kleid mit Herzausschnitt und hohem Beinschlitz.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "Strapless sequin gown", c: ["Navy", "Denim blue"], d: "Strapless sequin gown with sweetheart neckline and high leg slit.", m: 'Material and care as per the label – our stores are happy to advise you.' } },
    { id: '606819', art: '606819', img: 'k03', imgs: ["k03"], cat: 'abend', price: null, colors: ["#cfcac4"], sizes: [34,36,38,40,42,44],
      de: { n: "Abendkleid mit V-Ausschnitt", c: ["Silbergrau"], d: "Schlichtes, fließendes Abendkleid mit tiefem V-Ausschnitt.", m: 'Material- und Pflegeangaben laut Etikett – gern beraten wir dich in der Filiale.' },
      en: { n: "V-neck evening gown", c: ["Silver grey"], d: "Simple, flowing evening gown with deep V-neckline.", m: 'Material and care as per the label – our stores are happy to advise you.' } }
  ]
};
