/* PyKızak – sürükle bırak kod yazma. Metin kutusuyla aynı kodu düzenler. */
(function (root) {
  'use strict';
  const kacis = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), BOS = '___';
  const karis = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* boşluklu şablonu kodla eşleştirir; boşluklara yazılanları döndürür */
  function doldurulan(sablon, kod) { const m = new RegExp('^' + sablon.trimEnd().split(BOS).map(kacis).join('([^\\n]*?)') + '$').exec(kod.trimEnd()); return m ? m.slice(1) : null; }

  /* ---------- hazır parçalar ---------- */
  const KUME = [['<', '>', '==', '<=', '!='], ['+', '-', '*', '/', '//', '%'], ['and', 'or', 'not', 'in'], ['def', 'return', 'print', 'while'], ['elif', 'else', 'for', 'while'], ['print', 'len', 'sum', 'max', 'abs', 'range'], ['append', 'remove', 'split', 'count', 'insert']];
  function yanlisSoz(d) {
    if (/^-?\d+$/.test(d)) return [String(+d + 1), String(+d - 1), `"${d}"`]; if (/^\d*\.\d+$/.test(d)) return ['10', '1', '"10"'];
    if (/^".*"$/.test(d)) return [d.slice(1, -1), '"yol"', '0']; if (/\(\)$/.test(d)) return [d.slice(0, -2), 'def ' + d, 'print']; const k = KUME.find(x => x.includes(d)); if (k) return k.filter(x => x !== d).slice(0, 4);
    return [`"${d}"`, d + '()', 'print'];
  }
  function yanlisSatir(s) {
    const r = [], e = (a, b) => { const y = s.replace(a, b); if (y !== s) r.push(y); };
    e(/^(\w+)\(\)$/, '$1'); e(/\((\d+)\)/, (m, n) => `(${+n > 1 ? n - 1 : +n + 1})`); e(/ == /, ' = '); e(/:$/, ''); e(/ \+= .*/, m => ' =' + m.slice(3)); e(/ -= /, ' += '); e(/ < /, ' > '); e(/ > /, ' < '); e(/ and /, ' or '); e(/ or /, ' and ');
    e(/^print\("([^"]*)"\)$/, 'print($1)'); e(/^print\(([\p{L}_]\w*)\)$/u, 'print("$1")'); e(/^return /, 'print '); e(/range\(/, 'range(1, '); e(/ \/\/ /, ' * '); e(/ \/ /, ' * '); e(/ \* /, ' + '); e(/^def /, ''); e(/^elif /, 'if '); e(/^(\w+) = ("?[\w.]+"?)$/, '$2 = $1'); e(/^print/, 'Print');
    e(/^(\w+)\(\)$/, 'print($1)'); e(/^(\w+)\(\)$/, 'def $1()'); e(/\((\w+)\)$/, '("$1")'); e(/\((\w+)\)$/, '()'); e(/\[(\d+)\]/, (m, n) => `[${+n + 1}]`); e(/\[(\d+)\]/, ''); e(/\[::-1\]/, '[0]'); e(/\[::-1\]/, ''); e(/ != /, ' == '); e(/sorted\(/, 'len('); e(/ \+ /, ' - '); e(/^(\w+) = /, '$1 == '); e(/ \+= /, ' -= '); e(/ > /, ' == '); e(/^break$/, 'continue'); e(/^break$/, 'pass'); return r;
  }
  function parcala(tur, basla, cozum) {
    if (tur === 'eksik') { const d = doldurulan(basla, cozum) || []; const y = d.flatMap(yanlisSoz).filter(x => !d.includes(x)); return { tip: 'soz', dogru: d, l: karis([...new Set([...d, ...y.slice(0, Math.max(3, d.length + 2))])]) }; }
    const say = (l, x) => l.filter(q => q === x).length, duz = s => s.split('\n').map(q => q.trim()).filter(q => q && q[0] !== '#'), B = duz(basla || ''), C = duz(cozum);
    let d = [...new Set(C.filter(x => say(C, x) > say(B, x)))]; if (!d.length) d = [...new Set(C)];
    const hepsi = d.map(yanlisSatir), y = []; for (let k = 0; k < 12 && y.length < Math.min(4, d.length + 2); k++) hepsi.forEach(h => { if (h[k] && y.length < Math.min(4, d.length + 2) && ![...C, ...B, ...y].includes(h[k])) y.push(h[k]); });
    return { tip: 'satir', dogru: d, l: karis([...d, ...y]) };
  }
  if (root.PK) Object.assign(root.PK, { parcala, doldurulan });
  if (typeof document === 'undefined') return;

  /* ---------- ekran ---------- */
  const ok = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, TUT = '<svg viewBox="0 0 24 24" class="nokta" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>';
  function kur({ kutu, panel, kod, boya, degis, mesgul, ses }) {
    const prog = kutu.querySelector('.prog'), raf = kutu.querySelector('.raf'), yazi = kutu.querySelector('.yol'); let P = null, sec = -1, gecmis = [], sur = null, sira = false, sablon = '';
    const satirlar = () => { const l = kod.value.split('\n'); while (l.length > 1 && !l[l.length - 1].trim()) l.pop(); return l.length === 1 && !l[0].trim() ? [] : l; }, girinti = s => /^ */.exec(s)[0].length;
    function yaz(l) { gecmis.push(kod.value); kod.value = Array.isArray(l) ? l.join('\n') : l; degis(); }
    /* yeni satırın girintisi üstündekine göre */
    function oto(l, i, s) { let u = i - 1; while (u >= 0 && !l[u].trim()) u--; let g = u < 0 ? 0 : girinti(l[u]) + (/:\s*(#.*)?$/.test(l[u]) ? 4 : 0); if (/^(else|elif)\b/.test(s)) { g = 0; for (let k = u; k >= 0; k--) if (/^\s*(if|elif)\b/.test(l[k]) && (u < 0 || girinti(l[k]) < girinti(l[u]) || k === u)) { g = girinti(l[k]); break; } } if (/^def\b/.test(s)) g = 0; return ' '.repeat(g); }
    function ekle(i, s) { const l = satirlar(); l.splice(i, 0, oto(l, i, s) + s); sec = -1; yaz(l); ses(1); }
    function yerine(i, s) { const l = satirlar(); l[i] = (l[i].trim() ? ' '.repeat(girinti(l[i])) : oto(l, i, s)) + s; sec = -1; yaz(l); ses(1); }
    function tasi(a, b) { const l = satirlar(); if (b === a || b === a + 1) return; const [s] = l.splice(a, 1), j = b > a ? b - 1 : b; l.splice(j, 0, sira ? s : oto(l, j, s.trim()) + s.trim()); sec = -1; yaz(l); ses(1); }
    function bosluk(n, s) { const d = doldurulan(sablon, kod.value); if (!d) return; d[n] = s; let i = 0; yaz(sablon.split(BOS).reduce((a, b) => a + d[i++] + b)); ses(1); }
    function ciz(hata, on) {
      if (kutu.hidden || !P) return; const c = i => i + 1 === hata ? ' hata' : i + 1 === on ? ' on' : '', d = P.tip === 'soz' ? doldurulan(sablon, kod.value) : null;
      if (d) { let n = 0; prog.innerHTML = sablon.trimEnd().split('\n').map((s, i) => `<div class="sat${c(i)}"><b>${i + 1}</b><code>${s.split(BOS).map(boya).reduce((a, b) => { const v = d[n], h = `<span class="bos ${v === BOS || !v ? '' : 'dolu'}" data-n="${n}" role="button" tabindex="0">${v === BOS || !v ? 'buraya' : boya(v)}</span>`; n++; return a + h + b; })}</code></div>`).join(''); }
      else { const l = satirlar(); if (sec >= l.length) sec = -1; prog.innerHTML = l.map((s, i) => `<div class="sat${c(i)}${i === sec ? ' secili' : ''}${s.trim() ? '' : ' boslu'}" data-i="${i}"><b>${i + 1}</b><span class="tut" data-t="${i}" aria-label="Satırı taşı">${TUT}</span><code>${boya(s) || ' '}</code>${i === sec && !sira ? `<span class="is"><button data-is="sol" aria-label="Sola kaydır">${ok('m11 7-5 5 5 5M20 12H6')}</button><button data-is="sag" aria-label="Sağa kaydır">${ok('m13 7 5 5-5 5M4 12h14')}</button><button data-is="sil" aria-label="Satırı sil">${ok('m7 7 10 10M17 7 7 17')}</button></span>` : ''}</div>`).join('') || '<div class="davet">Parçaları buraya sürükle</div>'; }
      kutu.querySelector('.geri').disabled = !gecmis.length;
    }
    function rafCiz() { const l = sira ? [] : P.l; raf.innerHTML = l.map((s, i) => `<button class="par" data-p="${i}">${boya(s)}</button>`).join(''); raf.hidden = !l.length; yazi.textContent = sira ? 'Noktalı yerden tutup satırları doğru sıraya sürükle.' : P.tip === 'soz' ? 'Doğru parçayı tutup boşluğa sürükle ya da parçaya dokun.' : 'Parçayı koda sürükle ya da dokun. Düzenlemek için satıra dokun.'; }

    /* bırakılacak yer */
    function hedef(x, y) {
      const e = document.elementFromPoint(x, y); if (P.tip === 'soz' && doldurulan(sablon, kod.value) && !sira) { let en = null, m = 70; prog.querySelectorAll('.bos').forEach(b => { const r = b.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < m) { m = d; en = b; } }); return en && { bos: +en.dataset.n, el: en }; }
      const k = prog.getBoundingClientRect(); if (y < k.top - 24 || y > k.bottom + 24 || x < k.left - 30 || x > k.right + 30 || raf.contains(e)) return null;
      const l = [...prog.querySelectorAll('.sat')]; for (const s of l) { const r = s.getBoundingClientRect(), i = +s.dataset.i, u = (y - r.top) / r.height; if (y <= r.bottom || s === l[l.length - 1]) { if (sur.i == null && u > .28 && u < .72) return { yer: i, el: s }; return u < .5 ? { ara: i, el: s, ust: 1 } : { ara: i + 1, el: s }; } } return { ara: 0, el: prog };
    }
    function temiz() { prog.querySelectorAll('.h-yer,.h-ust,.h-alt').forEach(e => e.classList.remove('h-yer', 'h-ust', 'h-alt')); prog.classList.remove('h-yer'); }
    function goster(h) { temiz(); if (h) h.el.classList.add(h.ara == null || h.el === prog ? 'h-yer' : h.ust ? 'h-ust' : 'h-alt'); }
    let don = 0; function kay() { if (!sur?.hay) { don = 0; return; } const r = panel.getBoundingClientRect(), y = sur.y; if (y < r.top + 60) panel.scrollTop -= 9; else if (y > r.bottom - 40) panel.scrollTop += 9; don = requestAnimationFrame(kay); }
    kutu.addEventListener('pointerdown', e => {
      if (mesgul() || sur || e.button) return; const p = e.target.closest('.par'), t = e.target.closest('.tut'); if (!p && !t) return; e.preventDefault(); sur = { id: e.pointerId, x0: e.clientX, y0: e.clientY, y: e.clientY, s: p ? P.l[p.dataset.p] : satirlar()[t.dataset.t], i: t ? +t.dataset.t : null, el: p || t.closest('.sat') };
    });
    addEventListener('pointermove', e => {
      if (!sur || e.pointerId !== sur.id) return; sur.y = e.clientY; if (!sur.hay) { if (Math.hypot(e.clientX - sur.x0, e.clientY - sur.y0) < 7) return; const h = sur.hay = document.createElement('div'); h.className = 'hayalet'; h.innerHTML = boya(sur.s.trim()); document.body.append(h); sur.el.classList.add('gidiyor'); if (!don) kay(); }
      const dk = e.pointerType === 'touch' ? 34 : 0; sur.hay.style.transform = `translate(${e.clientX}px,${e.clientY - dk}px) translate(-50%,-50%)`; sur.h = hedef(e.clientX, e.clientY - dk); goster(sur.h);
    });
    function birak(e, iptal) {
      if (!sur || e.pointerId !== sur.id) return; const q = sur; sur = null; temiz(); q.el.classList.remove('gidiyor'); q.hay?.remove(); if (iptal || mesgul()) return;
      if (q.hay) { const h = q.h; if (!h) return ses(0); if (h.bos != null) return bosluk(h.bos, q.s); if (q.i != null) return h.ara != null && tasi(q.i, h.ara); return h.yer != null ? yerine(h.yer, q.s) : ekle(h.ara, q.s); }
      if (q.i != null) { sec = sec === q.i ? -1 : q.i; return degis(1); } dokun(q.s);
    }
    addEventListener('pointerup', e => birak(e)); addEventListener('pointercancel', e => birak(e, 1));
    /* sürüklemeden dokunma: ilk boşluğa, seçili satırın yerine ya da en sona */
    function dokun(s) { const d = P.tip === 'soz' && doldurulan(sablon, kod.value); if (d) { const n = d.findIndex(v => v === BOS || !v); return bosluk(n < 0 ? d.length - 1 : n, s); } sec >= 0 ? yerine(sec, s) : ekle(satirlar().length, s); }
    kutu.addEventListener('click', e => {
      if (mesgul()) return; const b = e.target.closest('button'), s = e.target.closest('.sat');
      if (b?.classList.contains('geri')) { if (gecmis.length) { kod.value = gecmis.pop(); sec = -1; degis(); } return; }
      if (b?.dataset.p && e.detail === 0) return dokun(P.l[b.dataset.p]);
      if (b?.dataset.is) { const l = satirlar(), g = girinti(l[sec]), t = l[sec].trim(); if (b.dataset.is === 'sil') { l.splice(sec, 1); sec = -1; } else l[sec] = ' '.repeat(Math.max(0, Math.min(16, b.dataset.is === 'sag' ? Math.floor(g / 4) * 4 + 4 : Math.ceil(g / 4) * 4 - 4))) + t; return yaz(l); }
      const n = e.target.closest('.bos.dolu'); if (n) return bosluk(+n.dataset.n, BOS);
      if (s && s.dataset.i != null && !e.target.closest('.tut') && !sira) { sec = sec === +s.dataset.i ? -1 : +s.dataset.i; degis(1); }
    });
    return { ciz, ac(tur, basla, cozum) { sira = tur === 'sirala'; sablon = basla || ''; P = parcala(tur, basla, cozum); sec = -1; gecmis = []; rafCiz(); }, bastan(v) { sec = -1; yaz(v); } };
  }
  root.Blok = { kur };
})(typeof window === 'undefined' ? globalThis : window);
