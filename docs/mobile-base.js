/* mobile-base.js：手机底子的脚本。放在 <head> 里，不要加 defer，免得先闪一下错的高度。
   每个嵌进来的 iframe 页面也要自己带一份。 */
(function () {
  'use strict';
  if (window.MobileBase) return;

  var root = document.documentElement;
  var vv = window.visualViewport;
  var touch = window.matchMedia('(pointer: coarse)');
  var w0 = 0, h0 = 0, stage = 0, turned = Date.now(), timer = 0, own = false, lastPointer = '';
  var TEXT = 'textarea,[contenteditable]:not([contenteditable="false"]),input:not([type=button]):not([type=submit])' +
    ':not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=image])';
  var MEDIA = 'img,picture,svg,video,canvas';

  function elementOf(t) { return t && t.nodeType === 3 ? t.parentElement : t; }
  function inside(t, sel) { t = elementOf(t); return !!(t && t.closest && t.closest(sel)); }
  function px(name, v) { root.style.setProperty(name, Math.round(v * 100) / 100 + 'px'); }
  function editing() { var a = document.activeElement; return !!(a && a.matches && a.matches(TEXT)); }
  function zoomed() { return !!vv && vv.scale > 1.01; }

  /* 返回：真正的宽高有没有变 */
  function measure() {
    if (zoomed()) return false; /* 放大着的时候量出来的不算，缩回来再量 */
    var w = window.innerWidth, h = window.innerHeight, now = Date.now(), changed = false;
    if (w0 && w !== w0) turned = now;
    /* 正在打字时不改整屏高度：有的浏览器会把键盘也算进去。转屏除外。 */
    if (!editing() || w !== w0) {
      changed = w !== w0 || h !== h0;
      /* --stage-h 只在载入和转屏时更新，地址栏收起、出来都不变 */
      if (w !== w0 || !touch.matches || Math.abs(h - stage) > 120 || (window.scrollY < 40 && now - turned < 3000)) {
        stage = h; px('--stage-h', h);
      }
      w0 = w; h0 = h; px('--app-h', h);
    }
    var seen = vv ? vv.height : h;
    var kb = editing() ? Math.max(0, h0 - seen) : 0;
    if (kb < 80) kb = 0; /* 外接键盘只有一条细工具条，不算 */
    px('--vv-h', kb ? seen : h0);
    px('--vv-top', kb && vv ? vv.offsetTop : 0);
    px('--kb', kb);
    root.classList.toggle('kb-open', kb > 0);
    return changed;
  }

  function announce() { own = true; window.dispatchEvent(new Event('resize')); own = false; }

  /* 从横屏的整页滚动转回一屏时，页面可能还停在滚过的位置 */
  function home() {
    if (Date.now() - turned < 3000 && (window.scrollX || window.scrollY) && getComputedStyle(root).overflowY === 'hidden') window.scrollTo(0, 0);
  }

  /* iPhone 上的 Chrome 转屏那一刻报的还是旧宽高，对的数字晚一点才有，而且不再通知
     （https://bugs.webkit.org/show_bug.cgi?id=170595）。所以每次变化后再看两秒，变了就补发 resize。 */
  function follow(e) {
    if (own) return;
    var type = e ? e.type : '';
    if (type === 'orientationchange') turned = Date.now();
    var changed = measure();
    /* 放大着转过去又转回来，数字和原来一样，可页面放大时已经按横屏排过：缩回原样一定要补发 */
    if (type === 'zoom' || (changed && type !== 'resize')) announce();
    clearInterval(timer);
    var n = 0;
    timer = setInterval(function () {
      if (measure()) announce();
      home();
      if (++n > 16) clearInterval(timer);
    }, 120);
  }

  measure();
  ['resize', 'orientationchange', 'pageshow'].forEach(function (n) { window.addEventListener(n, follow); });
  ['focusin', 'focusout'].forEach(function (n) { document.addEventListener(n, follow); });
  document.addEventListener('visibilitychange', function (e) { if (!document.hidden) follow(e); });
  if (vv) {
    vv.addEventListener('scroll', measure);
    vv.addEventListener('resize', function () {
      var was = root.classList.contains('mb-zoomed'), is = zoomed();
      root.classList.toggle('mb-zoomed', is);
      if (was && !is) follow({ type: 'zoom' }); else measure();
    });
  }

  /* Safari 的双指手势。已经放大了就不拦：在别的网站的嵌入页里双指能把整页放大，拦住就缩不回来了。 */
  ['gesturestart', 'gesturechange'].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!zoomed()) e.preventDefault(); }, { passive: false });
  });

  /* 长按菜单、拖走图片、选中文字 */
  document.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; root.classList.remove('mb-keys'); }, true);
  /* 真的在用键盘走，触屏上才画焦点框（样式里认 mb-keys） */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' || (/^Arrow/.test(e.key) && !inside(e.target, TEXT))) root.classList.add('mb-keys');
  }, true);
  document.addEventListener('contextmenu', function (e) {
    if (inside(e.target, MEDIA)) { e.preventDefault(); return; }
    if (inside(e.target, TEXT) || inside(e.target, '.selectable')) return;
    if ((e.pointerType || lastPointer) === 'touch') e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (inside(e.target, '[draggable="true"]')) return;
    if (inside(e.target, MEDIA) || !(inside(e.target, TEXT) || inside(e.target, '.selectable'))) e.preventDefault();
  });
  document.addEventListener('selectstart', function (e) {
    if (!inside(e.target, TEXT) && !inside(e.target, '.selectable')) e.preventDefault();
  });

  window.MobileBase = {
    measure: measure,
    /* 是不是手机版式。样式里写同样的条件，见 README */
    phone: window.matchMedia('(max-width: 899px), (max-height: 519.98px) and (pointer: coarse)'),
    /* 新弹出的界面先挡住点击一小会儿，免得连点两下误触到刚出现的按钮 */
    guard: function (el, ms) {
      var old = el.style.pointerEvents;
      el.style.pointerEvents = 'none';
      setTimeout(function () { el.style.pointerEvents = old; }, ms || 350);
    }
  };
})();
