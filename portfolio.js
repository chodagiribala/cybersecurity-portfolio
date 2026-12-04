(function () {
  var theme = document.getElementById('theme');
  var root = document.documentElement;
  function applyTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === 'dark' ? 'Light mode' : 'Dark mode';
    theme.setAttribute('aria-label', 'Switch to ' + (value === 'dark' ? 'light' : 'dark') + ' mode');
  }
  var chosen = 'dark';
  try { chosen = localStorage.getItem('portfolio-theme') || 'dark'; } catch(e) {}
  applyTheme(chosen === 'light' ? 'light' : 'dark');
  theme.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch(e) {}
  });
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.getElementById('sig');
  if (svg) {
    var el = function (name, attrs, style) {
      var e = document.createElementNS(NS, name), k;
      for (k in attrs) e.setAttribute(k, attrs[k]);
      if (style) for (k in style) e.style[k] = style[k];
      return e;
    };
    var W = 480, PAD = 16, N = 96, F0 = 58, F1 = 70;
    var SIG_TOP = 28, SIG_H = 104, MID = SIG_TOP + SIG_H / 2, AMP = 46;
    var x = function (i) { return PAD + i * (W - 2 * PAD) / (N - 1); };

    var s = [], i, v, base;
    for (i = 0; i < N; i++) {
      base = Math.sin(2 * Math.PI * i / 24);
      v = (i >= F0 && i <= F1) ? 0.38 * base + 0.3 * Math.sin(2 * Math.PI * i / 5.5) : base;
      v += 0.05 * Math.sin(i * 1.9) + 0.03 * Math.sin(i * 3.7);
      s.push(Math.max(-1, Math.min(1, v)));
    }

    var mono = { fontFamily: 'var(--font-mono)' };
    var label = function (txt, lx, ly, color) {
      var t = el('text', { x: lx, y: ly, 'font-size': 12 }, { fontFamily: 'var(--font-mono)', fill: color, letterSpacing: '0.08em' });
      t.textContent = txt;
      return t;
    };

    svg.appendChild(el('rect', { x: x(F0), y: SIG_TOP - 8, width: x(F1) - x(F0), height: SIG_H + 16 }, { fill: 'var(--sun)', opacity: 0.18 }));
    svg.appendChild(el('line', { x1: PAD, x2: W - PAD, y1: MID, y2: MID, 'stroke-width': 1 }, { stroke: 'var(--line)' }));

    var pts = [];
    for (i = 0; i < N; i++) pts.push(x(i).toFixed(1) + ',' + (MID - s[i] * AMP).toFixed(1));
    svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, { stroke: 'var(--accent)' }));

    svg.appendChild(label('SIGNAL', PAD, 14, 'var(--muted)'));
    svg.appendChild(label('FAULT', x(F0), 14, 'var(--sun-text)'));

    var AX = W / 2;
    svg.appendChild(el('path', { d: 'M' + AX + ' 146 V164 M' + (AX - 5) + ' 158 L' + AX + ' 164 L' + (AX + 5) + ' 158', fill: 'none', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, { stroke: 'var(--muted)' }));

    svg.appendChild(label('IMAGE', PAD, 186, 'var(--muted)'));

    var COLS = 48, ROWS = 10, GY = 194, CH = 10;
    var cw = (W - 2 * PAD) / COLS, c, r, a, pos, d, k, fault, rect;
    for (c = 0; c < COLS; c++) {
      a = (s[2 * c] + s[2 * c + 1]) / 2;
      pos = (1 - (a + 1) / 2) * (ROWS - 1);
      fault = (2 * c >= F0 && 2 * c <= F1);
      for (r = 0; r < ROWS; r++) {
        d = r - pos;
        k = Math.exp(-d * d / 2);
        rect = el('rect', { x: (PAD + c * cw).toFixed(2), y: GY + r * CH, width: (cw - 1).toFixed(2), height: CH - 1, rx: 1 }, { fill: fault ? 'var(--sun)' : 'var(--accent)', opacity: (0.07 + 0.93 * k).toFixed(3) });
        svg.appendChild(rect);
      }
    }
  }

  var btn = document.getElementById('copy');
  var em = document.getElementById('email');
  var msg = document.getElementById('copymsg');
  var selectText = function () {
    try {
      var range = document.createRange();
      range.selectNodeContents(em);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
    msg.textContent = 'Selected. Use your device’s copy command.';
  };
  btn.addEventListener('click', function () {
    var text = em.textContent.trim();
    try {
      navigator.clipboard.writeText(text).then(function () {
        msg.textContent = 'Copied';
      }, selectText);
    } catch (e) {
      selectText();
    }
  });
})();
