/* ==========================================================================
   OFFDUTY Supply Co. — catalogo prodotti e look
   Tutti i dati del negozio stanno QUI: per cambiare un nome, un prezzo
   o una foto basta modificare questo file.
   ========================================================================== */
window.OFFDUTY = (function () {
  /* --- Immagini -----------------------------------------------------------
     Le foto dei MODELLI sono ancora segnaposto presi dalla demo originale.
     Le foto dei PRODOTTI usati nei look sono ritagli di quelle stesse foto
     (in assets/img/), così il capo nella lista è proprio quello indossato.
     Quando avremo foto nostre basta cambiare i percorsi qui sotto.        */
  var CDN = 'https://reel-ref-try-the-look.vercel.app/assets/';
  var LOCAL = './assets/img/';
  var IMG = {
    // vecchi segnaposto, usati solo dai prodotti che non compaiono nei look
    crewBeige: CDN + 'source-sweatshirt.webp',
    hoodieGrey: CDN + 'source-hoodie.webp',
    hoodieBlack: CDN + 'source-hoodie-black.webp'
  };
  // percorso di una foto ritagliata in assets/img/
  function crop(id) { return LOCAL + id + '.png'; }

  function model(n) {
    return { src: CDN + 'model-' + n + '-640.webp', large: CDN + 'original-look-' + n + '.webp' };
  }

  var SHOE = ['8', '9', '10', '11', '12', '13'];
  var APPAREL = ['S', 'M', 'L', 'XL'];
  var WAIST = ['28', '30', '32', '34', '36'];

  // testo sopra le taglie, in base alla categoria
  var LEGEND = { Sneakers: 'Shoe size (US)', Boots: 'Shoe size (US)', Denim: 'Waist', Pants: 'Waist' };

  /* --- Prodotti ---------------------------------------------------------- */
  var raw = [
    // id, nome, categoria, prezzo, immagine, altezza immagine (su 400 di larghezza), taglie, descrizione
    ['echo-park-low', 'Echo Park Low', 'Sneakers', 129, crop('echo-park-low'), 500, SHOE, 'A cream low-top with a black toe cap. Made for long walks to nowhere.'],
    ['venice-court', 'Venice Court', 'Sneakers', 129, crop('venice-court'), 500, SHOE, 'Clean white leather, nothing extra. Court shoe, boardwalk energy.'],
    ['midnight-runner', 'Midnight Runner', 'Sneakers', 129, crop('midnight-runner'), 500, SHOE, 'All-black leather on a chunky sole. Goes with everything you own.'],
    ['everyday-tee', 'Everyday Tee', 'Tees', 79, crop('everyday-tee'), 500, APPAREL, 'Heavyweight white cotton, boxy fit, built to be worn into the ground.'],
    ['sunrise-crew', 'Sunrise Crew', 'Crewnecks', 79, IMG.crewBeige, 581, APPAREL, 'A sand-colored crewneck in brushed fleece. Early mornings, slow coffee.'],
    ['pine-crew', 'Pine Crew', 'Knits', 98, crop('pine-crew'), 500, APPAREL, 'A chunky rib knit in olive green. Warm enough for the canyon at night.'],
    ['fog-hoodie', 'Fog Hoodie', 'Hoodies', 79, IMG.hoodieGrey, 555, APPAREL, 'Heather-grey hoodie in 400gsm fleece. Your new default.'],
    ['night-shift-hoodie', 'Night Shift Hoodie', 'Hoodies', 79, IMG.hoodieBlack, 536, APPAREL, 'Washed black with a faded star graphic. For the late ones.'],
    // nuovi prodotti, aggiunti perché i look corrispondano a ciò che indossano i modelli
    ['canyon-knit', 'Canyon Knit', 'Knits', 98, crop('canyon-knit'), 500, APPAREL, 'A charcoal wool-blend crew knit. Soft, heavy, a little cropped.'],
    ['ember-knit', 'Ember Knit', 'Knits', 98, crop('ember-knit'), 500, APPAREL, 'Rust-brown rib knit with a boxy fit. Layer it over a white tee.'],
    ['after-dark-tee', 'After Dark Tee', 'Tees', 79, crop('after-dark-tee'), 500, APPAREL, 'The Everyday Tee in washed black. Same weight, more mystery.'],
    ['fog-crew', 'Fog Crew', 'Crewnecks', 79, crop('fog-crew'), 500, APPAREL, 'Heather-grey crewneck in brushed fleece. The quiet one.'],
    ['silver-lake-denim', 'Silver Lake Denim', 'Denim', 98, crop('silver-lake-denim'), 500, WAIST, 'Wide-leg jeans in a classic mid-blue wash. Break them in, never break up.'],
    ['sunset-denim', 'Sunset Denim', 'Denim', 98, crop('sunset-denim'), 500, WAIST, 'Extra-wide jeans in a sun-faded vintage wash.'],
    ['malibu-denim', 'Malibu Denim', 'Denim', 98, crop('malibu-denim'), 500, WAIST, 'Baggy jeans in a light bleached wash. Beach not included.'],
    ['concrete-denim', 'Concrete Denim', 'Denim', 98, crop('concrete-denim'), 500, WAIST, 'Wide-leg jeans in washed grey. City color, easy fit.'],
    ['topanga-cord', 'Topanga Cord', 'Pants', 98, crop('topanga-cord'), 500, WAIST, 'Relaxed corduroy pants in chocolate brown.'],
    ['griffith-runner', 'Griffith Runner', 'Sneakers', 129, crop('griffith-runner'), 500, SHOE, 'A grey suede runner with a cushioned sole. Hike-ready, coffee-run approved.'],
    ['wilson-boot', 'Wilson Boot', 'Boots', 149, crop('wilson-boot'), 500, SHOE, 'Tan suede hiking boot with red laces. Trail to diner, no change needed.']
  ];

  var products = raw.map(function (p, i) {
    var sizes = p[6];
    return {
      id: p[0],
      name: p[1],
      category: p[2],
      price: p[3],
      image: p[4],
      imageH: p[5],
      sizes: sizes,
      legend: LEGEND[p[2]] || 'Size',
      description: p[7],
      url: './product.html?id=' + p[0],
      // id numerici inventati, unici per ogni taglia (es. 1001, 1002…)
      variants: sizes.map(function (s, j) {
        return { id: 1000 + i * 100 + j + 1, a: true, o: [s] };
      })
    };
  });

  var byId = {};
  products.forEach(function (p) { byId[p.id] = p; });

  /* --- I sei look della hero --------------------------------------------
     Ogni look = sopra + pantaloni + scarpe, cioè quello che indossa il modello.
     pins = posizione dei pallini sulla foto, in % [da sinistra, dall'alto],
     uno per prodotto e nello stesso ordine di "products".                  */
  var looks = [
    { key: 'l1', name: 'City Slow', model: model(1),
      products: ['canyon-knit', 'silver-lake-denim', 'griffith-runner'],
      pins: [[50, 28], [44, 66], [45, 95]], tags: {},
      description: 'A charcoal knit and easy denim.' },
    { key: 'l2', name: 'Gallery Night', model: model(5),
      products: ['everyday-tee', 'sunset-denim', 'echo-park-low'],
      pins: [[50, 33], [39, 70], [30, 96]], tags: { 'sunset-denim': 'New' },
      description: 'A clean white tee and relaxed denim.' },
    { key: 'l3', name: 'Pine & Concrete', model: model(4),
      products: ['pine-crew', 'topanga-cord', 'wilson-boot'],
      pins: [[50, 32], [42, 70], [45, 95]], tags: { 'topanga-cord': 'New' },
      description: 'Olive knitwear. A grounded palette.' },
    { key: 'l4', name: 'Studio Day', model: model(6),
      products: ['after-dark-tee', 'malibu-denim', 'venice-court'],
      pins: [[52, 35], [38, 70], [36, 95]], tags: {},
      description: 'Black, white and laid-back denim.' },
    { key: 'l5', name: 'Records & Wine', model: model(3),
      products: ['ember-knit', 'concrete-denim', 'midnight-runner'],
      pins: [[50, 32], [42, 70], [47, 96]], tags: {},
      description: 'Rust layers over a white tee.' },
    { key: 'l6', name: 'Weekend Errands', model: model(2),
      products: ['fog-crew', 'silver-lake-denim', 'venice-court'],
      pins: [[52, 33], [45, 70], [39, 95]], tags: {},
      description: 'A grey crew and your favorite denim.' }
  ];

  var money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  return {
    products: products,
    byId: byId,
    looks: looks,
    bundleDiscount: 0.10,
    formatMoney: function (n) { return money.format(n); },
    findVariant: function (variantId) {
      for (var i = 0; i < products.length; i++) {
        for (var j = 0; j < products[i].variants.length; j++) {
          if (products[i].variants[j].id === variantId) return { product: products[i], variant: products[i].variants[j] };
        }
      }
      return null;
    }
  };
})();
