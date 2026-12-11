(function () {
  'use strict';
  function install() {
    if (!document.body.classList.contains('catalog-libreria-ruiz')) return;
    var originalApply = window.applyLanguage;
    if (typeof originalApply !== 'function' || originalApply.__ruizPolishWrapper) return;
    var saved = document.getElementById('ruizSavedAt');
    function localize() {
      var lang = window.currentLanguage;
      if (lang !== 'en' && lang !== 'zh') {
        document.querySelectorAll('[data-ruiz-i18n-original]').forEach(function (el) {
          var raw = el.getAttribute('data-ruiz-i18n-original');
          if (raw != null) {
            ['aria-label', 'title'].forEach(function (a) {
              if (el.hasAttribute(a)) el.setAttribute(a, raw);
            });
            el.removeAttribute('data-ruiz-i18n-original');
          }
        });
        if (saved && saved.__ruizSavedOriginal != null) saved.textContent = saved.__ruizSavedOriginal;
        return;
      }
      var en = lang === 'en';
      document.querySelectorAll('.product-card[data-code]').forEach(function (card) {
        var code = card.getAttribute('data-code');
        var products = en ? window.RUIZ_EN_PRODUCTS : window.RUIZ_ZH_PRODUCTS;
        var product = products && products[code];
        if (!product) return;
        card.querySelectorAll('[aria-label], [title]').forEach(function (el) {
          var raw = el.getAttribute('data-ruiz-i18n-original');
          if (raw == null) {
            raw = el.getAttribute('aria-label') || el.getAttribute('title') || '';
            if (raw) el.setAttribute('data-ruiz-i18n-original', raw);
          }
          if (!raw) return;
          var value = raw;
          if (/^Consultar por WhatsApp por /.test(raw)) value = en ? 'Ask about ' + product.name + ' on WhatsApp' : '通过 WhatsApp 咨询：' + product.name;
          else if (/^Ver QR de /.test(raw)) value = en ? 'View QR code for ' + product.name : '查看商品二维码：' + product.name;
          else if (/^Abrir presentación de /.test(raw)) value = en ? 'Open demo for ' + product.name : '查看商品演示：' + product.name;
          else if (/^Ver detalles de /.test(raw)) value = en ? 'View details for ' + product.name : '查看商品详情：' + product.name;
          else if (/^Agregar .+ al pedido$/.test(raw)) value = en ? 'Add ' + product.name + ' to your order' : '将 ' + product.name + ' 加入订单';
          else if (/^Comprar .+ directo con Mercado Pago$/.test(raw)) value = en ? 'Buy ' + product.name + ' with Mercado Pago' : '通过 Mercado Pago 购买 ' + product.name;
          ['aria-label', 'title'].forEach(function (a) {
            if (el.getAttribute(a) && (a !== 'title' || /QR|producto|product/i.test(el.getAttribute(a)))) el.setAttribute(a, value);
          });
        });
      });
      document.querySelectorAll('.ruiz-ink-widget[aria-label]').forEach(function (el) {
        var raw = el.getAttribute('data-ruiz-i18n-original');
        if (raw == null) { raw = el.getAttribute('aria-label') || ''; el.setAttribute('data-ruiz-i18n-original', raw); }
        var category = raw.replace(/^Probá los colores de\s*/i, '').trim();
        if (raw.indexOf('Probá los colores de') === 0) {
          var translated = en ? 'Try the colours of ' + (window.RUIZ_EN_TEXT[category] || category) : '试试' + (category === 'biromes' ? '圆珠笔' : category === 'marcadores' ? '记号笔' : category === 'resaltadores' ? '荧光笔' : (window.RUIZ_ZH_TEXT[category] || '这些商品')) + '的颜色';
          el.setAttribute('aria-label', translated);
        }
      });
      if (saved) {
        if (saved.__ruizSavedOriginal == null) saved.__ruizSavedOriginal = saved.textContent;
        var text = saved.__ruizSavedOriginal;
        var m = text.match(/^Catálogo guardado (.+)\. La lista del pedido se guarda también en este teléfono\.$/);
        if (m) saved.textContent = en ? 'Catalog saved ' + m[1] + '. The order list is also saved on this device.' : '目录已保存 ' + m[1] + '。订单清单也保存在这台设备上。';
        else if (text === 'Abrí con internet para guardar productos y precios en este teléfono.') saved.textContent = en ? 'Open the catalog online to save products and prices on this device.' : '联网打开目录，即可将商品和价格保存在这台设备上。';
      }
    }
    function wrappedApplyLanguage() {
      var result = originalApply.apply(this, arguments);
      localize();
      return result;
    }
    wrappedApplyLanguage.__ruizPolishWrapper = true;
    window.applyLanguage = wrappedApplyLanguage;
    localize();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
