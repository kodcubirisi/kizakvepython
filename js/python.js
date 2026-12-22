/* PyKızak – tarayıcıda çalışan küçük Python yorumlayıcısı (internet gerekmez).
   Desteklenenler: değişken, sayı, metin, f-string, liste, sözlük, demet, if/elif/else,
   for, while, break/continue/pass, def/return/global, liste üreteci, temel yerleşik fonksiyonlar. */
(function (root) {
  'use strict';

  class PyErr extends Error {
    constructor(type, msg, line) { super(msg); this.type = type; this.line = line; }
  }
  class Flt { constructor(v) { this.v = v; } }
  class Tup { constructor(a) { this.a = a; } }
  class Fn { constructor(name, params, body, locals) { Object.assign(this, { name, params, body, locals }); } }

  const KW = new Set('if elif else for while in not and or def return break continue pass True False None global is import from class try except lambda with del'.split(' '));

  /* ---------- 1. Parçalama ---------- */
  function tokenize(src) {
    const toks = [], ind = [0];
    let depth = 0, openLine = 0;
    const lines = src.replace(/\r/g, '').split('\n');
    lines.forEach((raw, li) => {
      const L = li + 1, s = raw.replace(/\t/g, '    ').replace(/\u00a0/g, ' ');
      let i = 0;
      if (!depth) {
        while (s[i] === ' ') i++;
        if (i >= s.length || s[i] === '#') return;
        const top = ind[ind.length - 1];
        if (i > top) { ind.push(i); toks.push({ t: 'INDENT', L }); }
        while (i < ind[ind.length - 1]) { ind.pop(); toks.push({ t: 'DEDENT', L }); }
        if (i !== ind[ind.length - 1]) throw new PyErr('IndentationError', 'Bu satırın başındaki boşluk üstteki satırlarla aynı hizada değil.', L);
      }
      while (i < s.length) {
        const c = s[i];
        if (c === ' ') { i++; continue; }
        if (c === '#') break;
        let m;
        if ((m = /^[fF]?(["'])/.exec(s.slice(i)))) {
          const f = m[0].length === 2, q = m[1];
          let j = i + m[0].length, v = '';
          for (; ; j++) {
            if (j >= s.length) throw new PyErr('SyntaxError', `Metin kapanmamış. Sonuna ${q} işareti koymalısın.`, L);
            if (s[j] === '\\') { j++; v += ({ n: '\n', t: '\t' })[s[j]] || s[j]; continue; }
            if (s[j] === q) break;
            v += s[j];
          }
          toks.push({ t: f ? 'FSTR' : 'STR', v, L }); i = j + 1; continue;
        }
        if (/[“”‘’]/.test(c)) throw new PyErr('SyntaxError', 'Eğik tırnak kullanılmış. Python düz tırnak ister: "böyle".', L);
        if ((m = /^(\d+\.\d*|\.\d+|\d+)/.exec(s.slice(i)))) {
          if (/[\p{L}_]/u.test(s[i + m[0].length] || '')) throw new PyErr('SyntaxError', 'Bir isim rakamla başlayamaz.', L);
          toks.push({ t: 'NUM', v: m[0].includes('.') ? new Flt(+m[0]) : +m[0], L }); i += m[0].length; continue;
        }
        if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i)))) {
          toks.push({ t: KW.has(m[0]) ? m[0] : 'NAME', v: m[0], L, kw: KW.has(m[0]) }); i += m[0].length; continue;
        }
        if ((m = /^(\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|[-+*/%<>=()[\]{},:.])/.exec(s.slice(i)))) {
          if ('([{'.includes(m[0])) { if (!depth) openLine = L; depth++; }
          if (')]}'.includes(m[0])) { depth--; if (depth < 0) throw new PyErr('SyntaxError', `Fazladan bir "${m[0]}" var.`, L); }
          toks.push({ t: m[0], v: m[0], L }); i += m[0].length; continue;
        }
        throw new PyErr('SyntaxError', `"${c}" işaretini Python burada tanımıyor.`, L);
      }
      if (!depth) toks.push({ t: 'NL', L });
    });
    if (depth) throw new PyErr('SyntaxError', 'Açılan parantez kapanmamış.', openLine);
    const last = lines.length;
    while (ind.length > 1) { ind.pop(); toks.push({ t: 'DEDENT', L: last }); }
    toks.push({ t: 'EOF', L: last });
    return toks;
  }

  /* ---------- 2. Ayrıştırma ---------- */
  function parse(src) {
    const T = tokenize(src);
    let p = 0;
    const at = (...k) => k.includes(T[p].t);
    const show = t => t.t === 'NL' || t.t === 'EOF' ? 'satır sonu' : `"${t.v ?? t.t}"`;
    const err = (m, L = T[p].L) => { throw new PyErr('SyntaxError', m, L); };
    const eat = (k, m) => at(k) ? T[p++] : err(m || `Burada "${k}" bekleniyordu ama ${show(T[p])} geldi.`, at('NL', 'EOF', 'INDENT', 'DEDENT') && p ? T[p - 1].L : T[p].L);
    const N = (n, L, o) => Object.assign({ n, L }, o);

    function block(what, L) {
      if (!at(':')) {
        if (at('=')) err(`Karşılaştırma yaparken iki eşittir kullanılır: ==`, L);
        err(`"${what}" satırının sonuna iki nokta ( : ) koymalısın.`, L);
      }
      p++;
      if (!at('NL')) return [simple()];
      p++;
      if (!at('INDENT')) throw new PyErr('IndentationError', `"${what}" satırının altındaki komutları 4 boşluk içeriden yazmalısın.`, at('EOF') ? L : T[p].L);
      p++;
      const b = [];
      while (!at('DEDENT', 'EOF')) b.push(stmt());
      if (at('DEDENT')) p++;
      return b;
    }
    function stmt() {
      const t = T[p], L = t.L;
      if (t.t === 'INDENT') throw new PyErr('IndentationError', 'Bu satır gereksiz yere içeriden başlıyor. Başındaki boşlukları sil.', L);
      if (t.t === 'if') {
        p++; const c = expr(), b = block('if', L); let e = null;
        if (at('elif')) { T[p].t = 'if'; e = [stmt()]; }
        else if (at('else')) { const l = T[p++].L; e = block('else', l); }
        return N('If', L, { c, b, e });
      }
      if (t.t === 'elif' || t.t === 'else') err(`"${t.t}" tek başına olamaz; üstünde aynı hizada bir "if" olmalı.`);
      if (t.t === 'while') { p++; const c = expr(); return N('While', L, { c, b: block('while', L) }); }
      if (t.t === 'for') {
        p++; const v = target(); eat('in', '"for" satırında "in" eksik. Örnek: for i in range(3):');
        const it = exprs(); return N('For', L, { v, it, b: block('for', L) });
      }
      if (t.t === 'def') {
        p++; const name = eat('NAME', '"def" sözcüğünden sonra fonksiyonun adı gelmeli.').v;
        eat('(', 'Fonksiyon adından sonra parantez gelmeli: def ' + name + '():');
        const params = [];
        while (!at(')')) {
          const q = { name: eat('NAME', 'Parantezin içine parametre adı yazılmalı.').v };
          if (at('=')) { p++; q.d = expr(); }
          params.push(q); if (!at(')')) eat(',');
        }
        p++;
        return N('Def', L, { name, params, b: block('def', L) });
      }
      return simple();
    }
    function simple() {
      const s = small(), t = T[p];
      if (!at('NL', 'EOF', 'DEDENT')) {
        if (t.t === '=') err('Eşittir işaretinin sol tarafında bir değişken adı olmalı.');
        if (s.n === 'Expr' && s.v.n === 'Name') {
          if (t.t === 'STR' || t.t === 'NUM' || t.t === 'FSTR') err(`"${s.v.id}" yazdıktan sonra parantez açmalısın: ${s.v.id}(...)`);
          if (/^(if|elif|else|for|while|def|print)$/i.test(s.v.id)) err(`"${s.v.id}" küçük harfle yazılmalı: ${s.v.id.toLowerCase()}`);
        }
        err(`${show(t)} burada beklenmiyordu. Aynı satıra iki komut yazmış olabilirsin.`);
      }
      if (at('NL')) p++;
      return s;
    }
    function small() {
      const t = T[p], L = t.L;
      if (at('pass', 'break', 'continue')) { p++; return N(t.t, L); }
      if (at('return')) { p++; return N('Return', L, { v: at('NL', 'EOF') ? null : exprs() }); }
      if (at('global')) { p++; const ids = [eat('NAME').v]; while (at(',')) { p++; ids.push(eat('NAME').v); } return N('Global', L, { ids }); }
      if (at('import', 'from', 'class', 'try', 'except', 'lambda', 'with', 'del')) err(`"${t.t}" bu oyunda kullanılmıyor. Görev onsuz çözülebilir.`);
      const e = exprs();
      if (at('=')) {
        const ts = [chk(e)]; let v;
        while (at('=')) { p++; v = exprs(); if (at('=')) ts.push(chk(v)); }
        return N('Assign', L, { ts, v });
      }
      if (at('+=', '-=', '*=', '/=', '%=', '//=', '**=')) { const op = T[p++].t.slice(0, -1); return N('Aug', L, { t: chk(e), op, v: exprs() }); }
      return N('Expr', L, { v: e });
    }
    function chk(e) {
      if (e.n === 'Tuple') e.a.forEach(chk);
      else if (!['Name', 'Index'].includes(e.n)) err('Eşittir işaretinin sol tarafında bir değişken adı olmalı.', e.L);
      return e;
    }
    function target() {
      const L = T[p].L, a = [];
      do { if (a.length) p++; const t = eat('NAME', '"for" sözcüğünden sonra bir değişken adı gelmeli.'); a.push(N('Name', t.L, { id: t.v })); } while (at(','));
      return a.length > 1 ? N('Tuple', L, { a }) : a[0];
    }
    function exprs() {
      const L = T[p].L, e = expr();
      if (!at(',')) return e;
      const a = [e];
      while (at(',')) { p++; if (at('NL', 'EOF', '=', ')')) break; a.push(expr()); }
      return N('Tuple', L, { a });
    }
    function expr() {
      const e = or();
      if (at('if')) { const L = T[p++].L, c = or(); eat('else', 'Tek satırlık if için "else" de gerekir.'); return N('Tern', L, { c, a: e, b: expr() }); }
      return e;
    }
    function or() { let a = and(); while (at('or')) { const L = T[p++].L; a = N('Or', L, { a, b: and() }); } return a; }
    function and() { let a = not(); while (at('and')) { const L = T[p++].L; a = N('And', L, { a, b: not() }); } return a; }
    function not() { if (at('not')) { const L = T[p++].L; return N('Not', L, { a: not() }); } return cmp(); }
    function cmp() {
      const a = add(), ops = [];
      for (; ;) {
        let op;
        if (at('==', '!=', '<', '>', '<=', '>=', 'in')) op = T[p++].t;
        else if (at('is')) { p++; op = 'is'; if (at('not')) { p++; op = 'is not'; } }
        else if (at('not') && T[p + 1].t === 'in') { p += 2; op = 'not in'; }
        else break;
        ops.push([op, add()]);
      }
      return ops.length ? N('Cmp', a.L, { a, ops }) : a;
    }
    function add() { let a = mul(); while (at('+', '-')) { const o = T[p++]; a = N('Bin', o.L, { op: o.t, a, b: mul() }); } return a; }
    function mul() { let a = un(); while (at('*', '/', '//', '%')) { const o = T[p++]; a = N('Bin', o.L, { op: o.t, a, b: un() }); } return a; }
    function un() { if (at('-', '+')) { const o = T[p++]; return N('Un', o.L, { op: o.t, a: un() }); } return pow(); }
    function pow() { const a = post(); if (at('**')) { const o = T[p++]; return N('Bin', o.L, { op: '**', a, b: un() }); } return a; }
    function post() {
      let e = atom();
      for (; ;) {
        const L = T[p].L;
        if (at('(')) {
          p++; const a = [], kw = {};
          while (!at(')')) {
            if (at('NAME') && T[p + 1].t === '=') { const k = T[p].v; p += 2; kw[k] = expr(); }
            else { const x = expr(); a.push(at('for') ? comp(x, L) : x); }
            if (!at(')')) eat(',', 'Parantezin içindeki değerleri virgülle ayırmalısın.');
          }
          p++; e = N('Call', L, { f: e, a, kw });
        } else if (at('[')) {
          p++; let lo = null, hi = null, st = null, sl = false;
          if (!at(':')) lo = expr();
          if (at(':')) { sl = true; p++; if (!at(']', ':')) hi = expr(); if (at(':')) { p++; if (!at(']')) st = expr(); } }
          eat(']'); e = sl ? N('Slice', L, { o: e, lo, hi, st }) : N('Index', L, { o: e, i: lo });
        } else if (at('.')) { p++; e = N('Attr', L, { o: e, id: eat('NAME', 'Noktadan sonra bir komut adı gelmeli.').v }); }
        else return e;
      }
    }
    function comp(x, L) {
      p++; const v = target(); eat('in'); const it = or(); let c = null;
      if (at('if')) { p++; c = or(); }
      return N('Comp', L, { x, v, it, c });
    }
    function atom() {
      const t = T[p], L = t.L;
      if (at('NUM')) { p++; return N('Const', L, { v: t.v }); }
      if (at('STR', 'FSTR')) {
        const parts = [];
        while (at('STR', 'FSTR')) { const q = T[p++]; parts.push(q.t === 'STR' ? N('Const', L, { v: q.v }) : fstr(q)); }
        return parts.length === 1 ? parts[0] : N('Join', L, { a: parts });
      }
      if (at('True', 'False', 'None')) { p++; return N('Const', L, { v: t.t === 'None' ? null : t.t === 'True' }); }
      if (at('NAME')) { p++; return N('Name', L, { id: t.v }); }
      if (at('(')) {
        p++; if (at(')')) { p++; return N('Tuple', L, { a: [] }); }
        const e = exprs(); eat(')', 'Açılan parantezi kapatmalısın.'); return e;
      }
      if (at('[')) {
        p++; const a = [];
        while (!at(']')) {
          const x = expr(); if (at('for')) { const c = comp(x, L); eat(']'); return c; }
          a.push(x); if (!at(']')) eat(',', 'Listedeki elemanları virgülle ayırmalısın.');
        }
        p++; return N('List', L, { a });
      }
      if (at('{')) {
        p++; const a = [];
        while (!at('}')) { const k = expr(); eat(':', 'Sözlükte anahtar ile değer arasına ":" konur.'); a.push([k, expr()]); if (!at('}')) eat(','); }
        p++; return N('Dict', L, { a });
      }
      if (at('=')) err('Burada fazladan bir "=" var. Eşitlik sorarken == , değer verirken tek = kullan.');
      if (at('NL', 'EOF')) err('Satır yarım kalmış, devamı eksik.', p ? T[p - 1].L : L);
      return err(`${show(t)} burada beklenmiyordu.`);
    }
    function fstr(q) {
      const a = []; let s = q.v, buf = '';
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '{' && s[i + 1] === '{') { buf += '{'; i++; }
        else if (s[i] === '}' && s[i + 1] === '}') { buf += '}'; i++; }
        else if (s[i] === '{') {
          let d = 1, j = i + 1;
          for (; j < s.length && d; j++) { if ('{[('.includes(s[j])) d++; if ('}])'.includes(s[j])) d--; }
          if (d) err('f-string içindeki { kapanmamış.', q.L);
          let body = s.slice(i + 1, j - 1), fmt = null;
          const m = /:([^\[\]:]*)$/.exec(body); if (m) { fmt = m[1]; body = body.slice(0, m.index); }
          const mod = parse(body);
          if (mod.length !== 1 || mod[0].n !== 'Expr') err('f-string içindeki { } boş ya da hatalı.', q.L);
          if (buf) a.push(N('Const', q.L, { v: buf })); buf = '';
          a.push(N('Fmt', q.L, { v: fixL(mod[0].v, q.L), fmt })); i = j - 1;
        } else buf += s[i];
      }
      if (buf || !a.length) a.push(N('Const', q.L, { v: buf }));
      return N('Join', q.L, { a });
    }
    const out = [];
    while (!at('EOF')) out.push(stmt());
    return out;
  }
  function fixL(n, L) { walk([n], x => { x.L = L; }); return n; }
  function walk(n, f) {
    if (Array.isArray(n)) return n.forEach(x => walk(x, f));
    if (n && typeof n === 'object' && !(n instanceof Flt)) { if (n.n) f(n); for (const k in n) if (typeof n[k] === 'object') walk(n[k], f); }
  }

  /* ---------- 3. Çalıştırma ---------- */
  const isN = v => typeof v === 'number' || v instanceof Flt || typeof v === 'boolean';
  const num = v => v instanceof Flt ? v.v : +v;
  const tname = v => v === null ? 'NoneType' : typeof v === 'boolean' ? 'bool' : typeof v === 'number' ? 'int' : v instanceof Flt ? 'float'
    : typeof v === 'string' ? 'str' : Array.isArray(v) ? 'list' : v instanceof Tup ? 'tuple' : v instanceof Map ? 'dict' : 'function';
  const TR = { int: 'sayı', float: 'ondalıklı sayı', str: 'metin', list: 'liste', bool: 'doğru/yanlış', NoneType: 'boş değer (None)', tuple: 'demet', dict: 'sözlük', function: 'fonksiyon' };
  const truth = v => v === null ? false : isN(v) ? num(v) !== 0 : typeof v === 'string' || Array.isArray(v) ? v.length > 0 : v instanceof Tup ? v.a.length > 0 : v instanceof Map ? v.size > 0 : true;
  function repr(v) {
    if (typeof v === 'string') return v.includes("'") && !v.includes('"') ? `"${v}"` : `'${v.replace(/'/g, "\\'")}'`;
    if (Array.isArray(v)) return '[' + v.map(repr).join(', ') + ']';
    if (v instanceof Tup) return '(' + v.a.map(repr).join(', ') + (v.a.length === 1 ? ',' : '') + ')';
    if (v instanceof Map) return '{' + [...v].map(([k, x]) => repr(k) + ': ' + repr(x)).join(', ') + '}';
    return str(v);
  }
  function str(v) {
    if (v === null) return 'None';
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (typeof v === 'string') return v;
    if (typeof v === 'number') return String(v);
    if (v instanceof Flt) return Number.isInteger(v.v) && Math.abs(v.v) < 1e16 ? v.v + '.0' : String(v.v);
    if (v instanceof Fn || typeof v === 'function') return `<fonksiyon ${v.pyname || v.name}>`;
    return repr(v);
  }
  function eq(a, b) {
    if (isN(a) && isN(b)) return num(a) === num(b);
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => eq(x, b[i]));
    if (a instanceof Tup && b instanceof Tup) return eq(a.a, b.a);
    return a === b;
  }
  function lev(a, b) {
    const d = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { let pr = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, pr + (a[i - 1] === b[j - 1] ? 0 : 1)); pr = t; } }
    return d[b.length];
  }
  const plain = s => s.toLowerCase().replace(/[ıi̇]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/_/g, '');

  /* host.pre: öğrencinin kodundan önce, host.post: sonra sessizce çalışır */
  /* host = { fns:{ad:fonksiyon}, print(metin), line(no, değişkenler) } */
  function run(src, host) {
    let quiet = false;
    const ast = parse(src), G = new Map(), LIMIT = 4000;
    let steps = 0, cur = 1, depth = 0;
    const E = (t, m, L = cur) => { throw new PyErr(t, m, L); };
    const need = (args, lo, hi, name) => { if (args.length < lo || args.length > hi) E('TypeError', args.length < lo ? `${name}() parantezinin içine bir değer yazmalısın.` : `${name}() bu kadar değer almaz.`); };
    const iter = v => Array.isArray(v) ? v : typeof v === 'string' ? [...v] : v instanceof Tup ? v.a : v instanceof Map ? [...v.keys()] : E('TypeError', `${TR[tname(v)]} üzerinde tek tek gezilemez. Belki range(...) yazman gerekiyordur.`);
    const int = (v, n) => typeof v === 'number' || typeof v === 'boolean' ? +v : E('TypeError', `${n} için tam sayı gerekir, sen ${TR[tname(v)]} verdin.`);
    const cmpV = (a, b) => {
      if (isN(a) && isN(b)) return num(a) - num(b);
      if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
      if (Array.isArray(a) && Array.isArray(b)) { for (let i = 0; i < Math.min(a.length, b.length); i++) if (!eq(a[i], b[i])) return cmpV(a[i], b[i]); return a.length - b.length; }
      return E('TypeError', `${TR[tname(a)]} ile ${TR[tname(b)]} büyüklük olarak karşılaştırılamaz.`);
    };
    const mm = (n, s) => (...a) => { need(a, 1, 99, n); const l = a.length === 1 ? iter(a[0]) : a; if (!l.length) E('ValueError', `${n}() boş listeyle çalışmaz.`); return l.reduce((x, y) => cmpV(y, x) * s > 0 ? y : x); };
    const sortd = (l, kw) => { const r = [...l].sort(cmpV); return kw && kw.reverse && truth(kw.reverse) ? r.reverse() : r; };
    const B = {
      print: Object.assign((a, kw) => { host.print(a.map(str).join('sep' in kw ? str(kw.sep) : ' ')); return null; }, { kw: 1 }),
      range: (...a) => {
        need(a, 1, 3, 'range'); a = a.map(x => int(x, 'range()'));
        const [s, e, d] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], a[2] ?? 1], r = [];
        if (!d) E('ValueError', 'range() adımı 0 olamaz.');
        for (let i = s; d > 0 ? i < e : i > e; i += d) { r.push(i); if (r.length > LIMIT) break; } return r;
      },
      len: (...a) => { need(a, 1, 1, 'len'); if (isN(a[0]) || a[0] === null) E('TypeError', `len() bir liste ya da metnin uzunluğunu verir; ${TR[tname(a[0])]} olmaz.`); return a[0] instanceof Map ? a[0].size : iter(a[0]).length; },
      str: (...a) => a.length ? str(a[0]) : '',
      int: (...a) => { need(a, 1, 1, 'int'); if (isN(a[0])) return Math.trunc(num(a[0])); if (typeof a[0] === 'string' && /^\s*[-+]?\d+\s*$/.test(a[0])) return parseInt(a[0], 10); return E('ValueError', `${repr(a[0])} tam sayıya çevrilemez.`); },
      float: (...a) => { need(a, 1, 1, 'float'); const v = isN(a[0]) ? num(a[0]) : Number(a[0]); return isNaN(v) ? E('ValueError', `${repr(a[0])} sayıya çevrilemez.`) : new Flt(v); },
      bool: (...a) => a.length ? truth(a[0]) : false,
      list: (...a) => a.length ? [...iter(a[0])] : [],
      abs: (...a) => { need(a, 1, 1, 'abs'); return a[0] instanceof Flt ? new Flt(Math.abs(a[0].v)) : Math.abs(num(a[0])); },
      round: (...a) => { need(a, 1, 2, 'round'); const k = 10 ** (a[1] ?? 0), x = num(a[0]) * k, f = Math.floor(x), r = (x - f === 0.5 ? (f % 2 ? f + 1 : f) : Math.round(x)) / k; return a.length > 1 && a[0] instanceof Flt ? new Flt(r) : r; },
      sum: (...a) => { need(a, 1, 1, 'sum'); return iter(a[0]).reduce((x, y) => bin('+', x, y), 0); },
      min: mm('min', -1), max: mm('max', 1),
      sorted: Object.assign((a, kw) => { need(a, 1, 1, 'sorted'); return sortd(iter(a[0]), kw); }, { kw: 1 }),
      reversed: (...a) => [...iter(a[0])].reverse(),
      enumerate: (...a) => iter(a[0]).map((x, i) => new Tup([i + (a[1] ?? 0), x])),
      type: (...a) => `<class '${tname(a[0])}'>`,
      input: () => E('NameError', 'Bu oyunda input() kullanılmıyor; değerleri doğrudan koda yaz.'),
    };
    for (const k in host.fns) B[k] = host.fns[k];
    for (const k in B) Object.defineProperty(B[k], 'pyname', { value: k, configurable: true });

    const M = {
      list: {
        append: (o, a) => { need(a, 1, 1, 'append'); o.push(a[0]); return null; },
        insert: (o, a) => { need(a, 2, 2, 'insert'); o.splice(int(a[0], 'insert()'), 0, a[1]); return null; },
        remove: (o, a) => { need(a, 1, 1, 'remove'); const i = o.findIndex(x => eq(x, a[0])); if (i < 0) E('ValueError', `${repr(a[0])} listede yok, silinemedi.`); o.splice(i, 1); return null; },
        pop: (o, a) => { if (!o.length) E('IndexError', 'Boş listeden eleman çıkarılamaz.'); let i = a.length ? int(a[0], 'pop()') : -1; if (i < 0) i += o.length; if (i < 0 || i >= o.length) E('IndexError', 'Listede bu sırada eleman yok.'); return o.splice(i, 1)[0]; },
        reverse: o => { o.reverse(); return null; }, sort: (o, a, kw) => { const r = sortd(o, kw); o.splice(0, o.length, ...r); return null; },
        count: (o, a) => o.filter(x => eq(x, a[0])).length, clear: o => { o.length = 0; return null; }, copy: o => [...o],
        index: (o, a) => { const i = o.findIndex(x => eq(x, a[0])); return i < 0 ? E('ValueError', `${repr(a[0])} listede yok.`) : i; },
        extend: (o, a) => { o.push(...iter(a[0])); return null; },
      },
      str: {
        upper: o => o.toUpperCase(), lower: o => o.toLowerCase(), strip: o => o.trim(), title: o => o.replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase()),
        replace: (o, a) => o.split(a[0]).join(a[1]), split: (o, a) => a.length ? o.split(a[0]) : o.trim().split(/\s+/), join: (o, a) => iter(a[0]).map(str).join(o),
        count: (o, a) => o.split(a[0]).length - 1, startswith: (o, a) => o.startsWith(a[0]), endswith: (o, a) => o.endsWith(a[0]), find: (o, a) => o.indexOf(a[0]),
      },
      dict: { keys: o => [...o.keys()], values: o => [...o.values()], items: o => [...o].map(e => new Tup(e)), get: (o, a) => o.has(a[0]) ? o.get(a[0]) : a[1] ?? null },
    };

    function near(id, pool) {
      const q = plain(id); let best = null, bd = 3;
      for (const k of pool) { const d = lev(q, plain(k)); if (d < bd && d < Math.max(2, k.length * .5)) { bd = d; best = k; } }
      return best;
    }
    function look(id, env, L) {
      if (env.v !== G) {
        if (env.v.has(id)) return env.v.get(id);
        if (env.locals.has(id) && !env.g.has(id)) E('UnboundLocalError', `"${id}" fonksiyonun içinde henüz değer almadan kullanılmış.`, L);
      }
      if (G.has(id)) return G.get(id);
      if (Object.hasOwn(B, id)) return B[id];
      if (/^_{2,}$/.test(id)) E('Eksik', 'Boşluğu ( ___ ) doldurman gerekiyor.', L);
      const s = near(id, [...env.v.keys(), ...G.keys(), ...Object.keys(B)]);
      return E('NameError', `"${id}" diye bir şey tanımıyorum.` + (s ? ` "${s}" mı demek istedin?` : ' Metinse tırnak içine al, değişkense önce ona değer ver.'), L);
    }
    function bin(op, a, b) {
      if (op === '+') {
        if (typeof a === 'string' && typeof b === 'string') return a + b;
        if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
        if ((typeof a === 'string') !== (typeof b === 'string')) E('TypeError', 'Metin ile sayı + ile toplanamaz. str(...) ya da f"..." kullanabilirsin.');
      }
      if (op === '*') {
        if (typeof b === 'string' || Array.isArray(b)) [a, b] = [b, a];
        if (typeof a === 'string' && typeof b === 'number') return a.repeat(Math.max(0, Math.min(b, 500)));
        if (Array.isArray(a) && typeof b === 'number') { const r = []; for (let i = 0; i < Math.min(b, 500); i++) r.push(...a); return r; }
      }
      if (!isN(a) || !isN(b)) E('TypeError', `${TR[tname(a)]} ile ${TR[tname(b)]} arasında "${op}" işlemi yapılamaz.`);
      const x = num(a), y = num(b), f = a instanceof Flt || b instanceof Flt;
      if ('/%//'.includes(op) && y === 0) E('ZeroDivisionError', 'Bir sayı sıfıra bölünemez.');
      const r = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : op === '/' ? x / y : op === '//' ? Math.floor(x / y) : op === '%' ? x - y * Math.floor(x / y) : x ** y;
      return f || op === '/' || (op === '**' && y < 0) ? new Flt(r) : r;
    }
    function has(b, a) {
      if (typeof b === 'string') return typeof a === 'string' ? b.includes(a) : E('TypeError', 'Metnin içinde yalnızca metin aranabilir.');
      return iter(b).some(x => eq(x, a));
    }
    function idx(o, i) {
      const l = typeof o === 'string' ? o : o instanceof Tup ? o.a : o;
      if (typeof l !== 'string' && !Array.isArray(l)) E('TypeError', `${TR[tname(o)]} için köşeli parantez kullanılamaz.`);
      let k = int(i, 'Sıra numarası'); if (k < 0) k += l.length;
      if (k < 0 || k >= l.length) E('IndexError', `Listede ${l.length} eleman var; ${str(i)} numaralı sıra yok. Saymaya 0'dan başlanır.`);
      return [l, k];
    }
    function ev(e, env) {
      if (++steps > LIMIT * 8) E('SonsuzDöngü', 'Program durmadan dönüyor. Döngünün bitebilmesi için bir şeyin değişmesi gerekir.');
      switch (e.n) {
        case 'Const': return e.v;
        case 'Name': return look(e.id, env, e.L);
        case 'List': return e.a.map(x => ev(x, env));
        case 'Tuple': return new Tup(e.a.map(x => ev(x, env)));
        case 'Dict': return new Map(e.a.map(([k, v]) => [ev(k, env), ev(v, env)]));
        case 'Join': return e.a.map(x => str(ev(x, env))).join('');
        case 'Fmt': { const v = ev(e.v, env), m = /^\.(\d)f$/.exec(e.fmt || ''); return m && isN(v) ? num(v).toFixed(+m[1]) : str(v); }
        case 'Tern': return truth(ev(e.c, env)) ? ev(e.a, env) : ev(e.b, env);
        case 'Or': { const a = ev(e.a, env); return truth(a) ? a : ev(e.b, env); }
        case 'And': { const a = ev(e.a, env); return truth(a) ? ev(e.b, env) : a; }
        case 'Not': return !truth(ev(e.a, env));
        case 'Un': { const a = ev(e.a, env); if (!isN(a)) E('TypeError', 'Eksi işareti yalnızca sayılarda kullanılır.'); const v = e.op === '-' ? -num(a) : num(a); return a instanceof Flt ? new Flt(v) : v + 0; }
        case 'Bin': return bin(e.op, ev(e.a, env), ev(e.b, env));
        case 'Cmp': {
          let a = ev(e.a, env);
          for (const [op, r] of e.ops) {
            const b = ev(r, env);
            for (const v of [a, b]) if (typeof v === 'function' || v instanceof Fn) E('TypeError', `"${v.pyname || v.name}" bir fonksiyon; cevabını almak için parantez koy: ${v.pyname || v.name}()`, e.L);
            const ok = op === '==' || op === 'is' ? eq(a, b) : op === '!=' || op === 'is not' ? !eq(a, b) : op === 'in' ? has(b, a) : op === 'not in' ? !has(b, a)
              : op === '<' ? cmpV(a, b) < 0 : op === '>' ? cmpV(a, b) > 0 : op === '<=' ? cmpV(a, b) <= 0 : cmpV(a, b) >= 0;
            if (!ok) return false; a = b;
          } return true;
        }
        case 'Index': { const o = ev(e.o, env), i = ev(e.i, env); if (o instanceof Map) return o.has(i) ? o.get(i) : E('KeyError', `Sözlükte ${repr(i)} anahtarı yok.`); const [l, k] = idx(o, i); return l[k]; }
        case 'Slice': {
          const o = ev(e.o, env), s = typeof o === 'string', l = [...iter(o)], g = x => x ? int(ev(x, env), 'Dilim') : undefined;
          const st = g(e.st) ?? 1; let r;
          if (st === 1) r = l.slice(g(e.lo), g(e.hi)); else if (st < 0 && !e.lo && !e.hi) r = l.reverse().filter((_, i) => i % -st === 0); else r = l.slice(g(e.lo), g(e.hi)).filter((_, i) => i % Math.max(1, st) === 0);
          return s ? r.join('') : r;
        }
        case 'Comp': { const r = []; for (const x of [...iter(ev(e.it, env))]) { assign(e.v, x, env); if (!e.c || truth(ev(e.c, env))) r.push(ev(e.x, env)); } return r; }
        case 'Attr': return E('AttributeError', `.${e.id} komutundan sonra parantez açmalısın: .${e.id}(...)`, e.L);
        case 'Call': {
          const kw = {};
          if (e.f.n === 'Attr') {
            const o = ev(e.f.o, env), t = tname(o), m = M[t] && Object.hasOwn(M[t], e.f.id) && M[t][e.f.id];
            if (!m) { const s = M[t] && near(e.f.id, Object.keys(M[t])); E('AttributeError', `${TR[t]} için .${e.f.id}() diye bir komut yok.` + (s ? ` .${s}() mi demek istedin?` : ''), e.L); }
            const a = e.a.map(x => ev(x, env)); for (const k in e.kw) kw[k] = ev(e.kw[k], env); cur = e.L; return m(o, a, kw);
          }
          const f = ev(e.f, env), a = e.a.map(x => ev(x, env));
          for (const k in e.kw) kw[k] = ev(e.kw[k], env);
          cur = e.L;
          if (f instanceof Fn) return call(f, a, kw);
          if (typeof f !== 'function') E('TypeError', `Bu bir ${TR[tname(f)]}, fonksiyon gibi çağrılamaz.`);
          if (f.kw) return f(a, kw);
          if (Object.keys(kw).length) E('TypeError', `${f.pyname}() içine "${Object.keys(kw)[0]}=" yazılmaz.`);
          return f(...a);
        }
      }
      return E('SyntaxError', 'Bu ifadeyi anlayamadım.', e.L);
    }
    function call(f, a, kw) {
      if (++depth > 60) E('RecursionError', `${f.name}() durmadan kendini çağırıyor.`);
      if (a.length > f.params.length) E('TypeError', `${f.name}() ${f.params.length ? f.params.length + ' değer' : 'hiç değer'} al${f.params.length ? 'ır' : 'maz'}, sen ${a.length} tane verdin.`);
      const env = { v: new Map(), g: new Set(), locals: f.locals };
      f.params.forEach((q, i) => {
        if (i < a.length) env.v.set(q.name, a[i]); else if (q.name in kw) env.v.set(q.name, kw[q.name]);
        else if (q.d) env.v.set(q.name, ev(q.d, { v: G }));
        else E('TypeError', `${f.name}() çağrısında "${q.name}" için bir değer vermelisin.`);
      });
      const r = body(f.body, env); depth--;
      return r && r.k === 'ret' ? r.v : null;
    }
    function assign(t, v, env) {
      if (t.n === 'Name') return void (env.v !== G && env.g.has(t.id) ? G : env.v).set(t.id, v);
      if (t.n === 'Tuple') { const l = iter(v); if (l.length !== t.a.length) E('ValueError', `${t.a.length} değişken var ama ${l.length} değer geldi.`); return t.a.forEach((x, i) => assign(x, l[i], env)); }
      const o = ev(t.o, env), i = ev(t.i, env);
      if (o instanceof Map) return void o.set(i, v);
      if (!Array.isArray(o)) E('TypeError', `${TR[tname(o)]} içindeki eleman değiştirilemez.`);
      const [l, k] = idx(o, i); l[k] = v;
    }
    function snap(env) {
      const r = {}; for (const [k, v] of G) if (!(v instanceof Fn)) r[k] = repr(v);
      if (env.v !== G) for (const [k, v] of env.v) r[k] = repr(v); return r;
    }
    let ticks = 0;
    function tick(s, env) {
      if (!quiet) cur = s.L;
      if (++ticks > LIMIT) E('SonsuzDöngü', 'Program durmadan dönüyor. Döngünün bitebilmesi için bir şeyin değişmesi gerekir.');
      if (!quiet) host.line(s.L, snap(env));
    }
    function body(b, env) { for (const s of b) { const r = ex(s, env); if (r) return r; } return null; }
    function ex(s, env) {
      if (s.n !== 'While') tick(s, env);
      switch (s.n) {
        case 'Expr': {
          const v = ev(s.v, env);
          if (s.v.n === 'Name' && (typeof v === 'function' || v instanceof Fn)) E('Parantez', `Komutun çalışması için parantez koymalısın: ${s.v.id}()`, s.L);
          if (s.v.n === 'Cmp' && s.v.ops[0][0] === '==' && s.v.a.n === 'Name') E('Eşittir', 'Değer verirken tek eşittir kullanılır: =', s.L);
          return null;
        }
        case 'Assign': { const v = ev(s.v, env); s.ts.forEach(t => assign(t, v, env)); return null; }
        case 'Aug': { const a = ev(s.t, env); assign(s.t, bin(s.op, a, ev(s.v, env)), env); return null; }
        case 'If': return truth(ev(s.c, env)) ? body(s.b, env) : s.e ? body(s.e, env) : null;
        case 'While': for (; ;) { tick(s, env); if (!truth(ev(s.c, env))) return null; const r = body(s.b, env); if (r) { if (r.k === 'break') return null; if (r.k === 'ret') return r; } }
        case 'For': {
          const l = iter(ev(s.it, env));
          for (let i = 0; i < l.length; i++) {
            if (i) tick(s, env); assign(s.v, l[i], env); const r = body(s.b, env);
            if (r) { if (r.k === 'break') return null; if (r.k === 'ret') return r; }
          } return null;
        }
        case 'Def': {
          const loc = new Set(s.params.map(q => q.name));
          walk(s.b, n => { if (n.n === 'Assign') n.ts.forEach(t => walk([t], x => x.n === 'Name' && t.n !== 'Index' && loc.add(x.id))); if (n.n === 'Aug' && n.t.n === 'Name') loc.add(n.t.id); if (n.n === 'For') walk([n.v], x => loc.add(x.id)); });
          env.v.set(s.name, new Fn(s.name, s.params, s.b, loc)); return null;
        }
        case 'Return': if (env.v === G) E('SyntaxError', '"return" yalnızca bir fonksiyonun içinde kullanılır.', s.L); return { k: 'ret', v: s.v ? ev(s.v, env) : null };
        case 'Global': s.ids.forEach(i => env.v !== G && env.g.add(i)); return null;
        case 'break': case 'continue': return { k: s.n };
      }
      return null;
    }
    const env0 = { v: G, g: new Set(), locals: new Set() };
    if (host.pre) { quiet = true; body(parse(host.pre), env0); quiet = false; }
    const r = body(ast, env0);
    if (r) E('SyntaxError', `"${r.k}" yalnızca döngü içinde kullanılır.`);
    host.line(0, snap({ v: G }));
    if (host.post) { quiet = true; cur = 0; body(parse(host.post), env0); }
  }

  root.MiniPy = { run, parse, walk, str, PyErr };
})(typeof window === 'undefined' ? globalThis : window);
