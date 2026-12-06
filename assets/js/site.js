/* Garimpo Digital AI — shared JS
 * Analytics placeholders: Eduardo, replace the IDs below with the real ones.
 * Until then every analytics call is guarded, so the site works normally. */
const ANALYTICS = { gtmId: 'GTM-XXXXXXX', ga4Id: 'G-XXXXXXXXXX', metaPixelId: '000000000000000' }; // Eduardo: replace with your real IDs.

window.dataLayer = window.dataLayer || [];

/* Returns true only when a real (non-placeholder) analytics ID is configured. */
function analyticsEnabled() {
  return ANALYTICS.gtmId && !ANALYTICS.gtmId.includes('XXXXXXX')
    && ANALYTICS.ga4Id && !ANALYTICS.ga4Id.includes('XXXXXXXXXX');
}

/* Fire a dataLayer event. Safe no-op when IDs are placeholders. */
function trackEvent(name, params) {
  try {
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
    if (typeof gtag === 'function' && analyticsEnabled()) {
      gtag('event', name, params || {});
    }
    if (typeof fbq === 'function' && ANALYTICS.metaPixelId && !ANALYTICS.metaPixelId.includes('000000000000000')) {
      fbq('trackCustom', name, params || {});
    }
  } catch (e) { /* analytics must never break the page */ }
}

function brl(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function fmtCount(n) {
  return Number(n || 0).toLocaleString('pt-BR');
}

let DB = null;

async function loadDB() {
  const res = await fetch('db.json');
  if (!res.ok) throw new Error('db.json não encontrado (HTTP ' + res.status + ')');
  DB = await res.json();
  return DB;
}

function productUrl(p) {
  return 'produto.html?id=' + encodeURIComponent(p.id);
}

function siteProductUrl(p) {
  return 'https://garimpodigital-ai.github.io/produto.html?id=' + encodeURIComponent(p.id);
}

function cardHTML(p) {
  var discount = Number(p.desconto_pct || 0);
  var badge = discount > 0 ? '<span class="badge">-' + discount + '% OFF</span>' : '';
  var stock = p.em_estoque ? '' : '<span class="badge stock-out">Esgotado</span>';
  /* No reviews yet: never show "⭐ 4.9 (0 avaliações)" — it reads as a contradiction. */
  var reviews = Number(p.avaliacoes || 0);
  var ratingText = reviews > 0
    ? '⭐ ' + esc(p.rating) + ' (' + fmtCount(reviews) + ' avaliações)'
    : 'Sem avaliações ainda';
  /* No real discount: never strike a "preço antigo" equal to the current price. */
  var oldPrice = (Number(p.preco_antigo || 0) > Number(p.preco || 0))
    ? '<s>' + brl(p.preco_antigo) + '</s>' : '';
  return '' +
    '<article class="card" data-id="' + esc(p.id) + '">' +
      '<a href="' + esc(productUrl(p)) + '" class="thumb" data-select-item="' + esc(p.id) + '" aria-label="' + esc(p.nome) + '">' +
        badge + stock +
        '<img src="' + esc(p.imagem) + '" alt="' + esc(p.nome) + '" loading="lazy">' +
      '</a>' +
      '<div class="body">' +
        '<h3><a href="' + esc(productUrl(p)) + '" data-select-item="' + esc(p.id) + '" style="color:inherit;text-decoration:none">' + esc(p.nome) + '</a></h3>' +
        '<div class="mkt">' + esc(p.marketplace) + ' · ' + ratingText + '</div>' +
        '<div class="price">' + oldPrice + '<strong>' + brl(p.preco) + '</strong></div>' +
        '<a class="btn" href="' + esc(p.link_afiliado) + '" target="_blank" rel="noopener sponsored" data-begin-checkout="' + esc(p.id) + '">VER OFERTA</a>' +
      '</div>' +
    '</article>';
}

function renderGrid(el, products) {
  if (!el) return;
  if (!products || products.length === 0) {
    el.innerHTML = '<div class="empty-box"><h2>Nenhuma oferta encontrada</h2><p>Tente outra busca ou outro filtro.</p></div>';
    return;
  }
  el.innerHTML = products.map(cardHTML).join('');
}

/* Delegated analytics: card clicks (select_item) and affiliate buttons (begin_checkout). */
document.addEventListener('click', function (ev) {
  var sel = ev.target.closest('[data-select-item]');
  if (sel) {
    var p = DB && DB.produtos ? DB.produtos.find(function (x) { return x.id === sel.getAttribute('data-select-item'); }) : null;
    trackEvent('select_item', p ? { item_id: p.id, item_name: p.nome, price: p.preco } : { item_id: sel.getAttribute('data-select-item') });
  }
  var buy = ev.target.closest('[data-begin-checkout]');
  if (buy) {
    var b = DB && DB.produtos ? DB.produtos.find(function (x) { return x.id === buy.getAttribute('data-begin-checkout'); }) : null;
    trackEvent('begin_checkout', b ? { item_id: b.id, item_name: b.nome, price: b.preco, currency: 'BRL' } : { item_id: buy.getAttribute('data-begin-checkout') });
  }
});

function showError(el, message) {
  if (!el) return;
  el.innerHTML = '<div class="error-box"><h2>Não consegui carregar as ofertas</h2><p>' + esc(message) + '</p><p>Tente recarregar a página. Se o problema continuar, confira se o arquivo db.json está ao lado desta página.</p></div>';
}
