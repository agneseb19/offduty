/* ==========================================================================
   OFFDUTY — piccoli script della home e della pagina prodotto
   ========================================================================== */
(function () {
  var C = window.OFFDUTY;

  function card(p) {
    return '<li class="product-card"><a href="' + p.url + '">' +
      '<span class="product-media"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy" width="400" height="' + p.imageH + '"></span>' +
      '<span class="product-meta"><span class="product-cat">' + p.category + '</span>' +
      '<span class="product-name">' + p.name + '</span>' +
      '<span class="product-price">' + C.formatMoney(p.price) + '</span></span></a></li>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    // best seller in home
    var grid = document.querySelector('[data-bestsellers]');
    if (grid) {
      grid.innerHTML = ['venice-court', 'fog-hoodie', 'everyday-tee', 'pine-crew', 'midnight-runner', 'sunrise-crew', 'night-shift-hoodie', 'echo-park-low']
        .map(function (id) { return card(C.byId[id]); }).join('');
    }

    // newsletter (solo demo)
    var form = document.querySelector('[data-newsletter]');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input');
        var msg = document.querySelector('[data-news-msg]');
        if (!input.value || !input.checkValidity()) { msg.textContent = 'Please enter a valid email address.'; return; }
        msg.textContent = "You're in. (Demo store — nothing was actually sent.)";
        form.reset();
      });
    }

    // pagina prodotto
    var pp = document.querySelector('[data-product-page]');
    if (pp) renderProduct(pp);
  });

  function renderProduct(root) {
    var id = new URLSearchParams(location.search).get('id');
    var p = C.byId[id] || C.products[0];
    document.title = p.name + ' — OFFDUTY Supply Co.';
    root.querySelector('[data-p-img]').src = p.image;
    root.querySelector('[data-p-img]').alt = p.name;
    root.querySelector('[data-p-cat]').textContent = p.category;
    root.querySelector('[data-p-name]').textContent = p.name;
    root.querySelector('[data-p-price]').textContent = C.formatMoney(p.price);
    root.querySelector('[data-p-desc]').textContent = p.description;
    root.querySelector('[data-p-legend]').textContent = p.legend;
    var vals = root.querySelector('[data-p-sizes]');
    vals.innerHTML = p.variants.map(function (v, j) {
      return '<label class="pill"><input type="radio" name="size" value="' + v.id + '"' + (j === 0 ? ' checked' : '') + '><span>' + v.o[0] + '</span></label>';
    }).join('');
    root.querySelector('[data-p-add]').addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var sel = vals.querySelector('input:checked');
      btn.disabled = true;
      btn.textContent = 'Adding…';
      window.OffdutyBag.add([{ id: +sel.value, quantity: 1 }]).then(function () {
        btn.disabled = false;
        btn.textContent = 'Added — add another';
      });
    });
    var more = root.querySelector('[data-p-more]');
    more.innerHTML = C.products.filter(function (x) { return x.id !== p.id; }).slice(0, 4).map(card).join('');
  }
})();
