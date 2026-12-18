/* ==========================================================================
   OFFDUTY — Bag (carrello) condivisa da tutte le pagine
   Salva i prodotti nel browser (localStorage). Nessun pagamento reale.
   ========================================================================== */
window.OffdutyBag = (function () {
  var KEY = 'offduty-bag-v1';
  var C = window.OFFDUTY;
  var entries = load();
  var toastTimer = null;

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(data)) return [];
      return data.filter(function (e) {
        return e && Number.isSafeInteger(e.id) && Number.isSafeInteger(e.quantity) &&
          e.quantity >= 1 && e.quantity <= 20 && C.findVariant(e.id);
      }).slice(0, 50);
    } catch (err) { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(entries)); } catch (err) { /* niente */ }
  }

  function count() {
    return entries.reduce(function (s, e) { return s + e.quantity; }, 0);
  }
  function updateCount() {
    var n = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
  }

  /* Aggiunge una lista di {id, quantity}. Restituisce una Promise
     (così la hero può mostrare lo spinner come in un negozio vero). */
  function add(items) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try {
          items.forEach(function (it) {
            var found = C.findVariant(it.id);
            if (!found || !found.variant.a) throw new Error('Please choose an available size.');
            var ex = entries.find(function (e) { return e.id === it.id; });
            if (ex) ex.quantity = Math.min(20, ex.quantity + 1);
            else entries.push({ id: it.id, quantity: 1 });
          });
          save();
          render();
          toast(items.length > 1 ? 'Look added to your bag' : 'Piece added to your bag');
          resolve();
        } catch (err) { reject(err); }
      }, 450);
    });
  }

  function remove(id) {
    entries = entries.filter(function (e) { return e.id !== id; });
    save();
    render();
  }

  function toast(text) {
    var el = document.getElementById('bag-status');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2500);
  }

  function render() {
    updateCount();
    var list = document.getElementById('bag-items');
    var total = document.getElementById('bag-total');
    var checkout = document.getElementById('bag-checkout');
    var note = document.getElementById('bag-checkout-note');
    if (!list) return;
    if (note) note.hidden = true;
    list.innerHTML = '';
    if (!entries.length) {
      list.innerHTML = '<p class="bag-note">Your bag is empty. Pick a size next to a piece to add it.</p>';
      total.textContent = '';
      checkout.disabled = true;
      return;
    }
    var sum = 0;
    entries.forEach(function (e) {
      var f = C.findVariant(e.id);
      var p = f.product;
      sum += p.price * e.quantity;
      var row = document.createElement('div');
      row.className = 'bag-row';
      row.innerHTML =
        '<img alt="">' +
        '<div><h3></h3><p></p><a class="bag-link">View product</a></div>' +
        '<button class="bag-remove" type="button">×</button>';
      var img = row.querySelector('img');
      img.src = p.image; img.alt = p.name;
      row.querySelector('h3').textContent = p.name;
      row.querySelector('p').textContent = 'Size ' + f.variant.o[0] + ' · Qty ' + e.quantity + ' · ' + C.formatMoney(p.price);
      row.querySelector('a').href = p.url;
      var btn = row.querySelector('button');
      btn.setAttribute('aria-label', 'Remove ' + p.name);
      btn.addEventListener('click', function () { remove(e.id); });
      list.appendChild(row);
    });
    total.textContent = 'Subtotal ' + C.formatMoney(sum);
    checkout.disabled = false;
  }

  function open() {
    var d = document.getElementById('bag-dialog');
    if (!d) return;
    render();
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  function close() {
    var d = document.getElementById('bag-dialog');
    if (d && d.open) d.close();
  }

  document.addEventListener('DOMContentLoaded', function () {
    render();
    document.querySelectorAll('[data-open-bag]').forEach(function (b) { b.addEventListener('click', open); });
    var d = document.getElementById('bag-dialog');
    if (!d) return;
    document.getElementById('close-bag').addEventListener('click', close);
    // clic fuori dal riquadro = chiudi
    d.addEventListener('click', function (ev) {
      var r = d.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) close();
    });
    document.getElementById('bag-checkout').addEventListener('click', function () {
      document.getElementById('bag-checkout-note').hidden = false;
    });
  });
  // se la bag cambia in un'altra scheda del browser, aggiorna
  window.addEventListener('storage', function (ev) { if (ev.key === KEY) { entries = load(); render(); } });

  return { add: add, open: open, close: close, count: count, toast: toast };
})();
