/* PyKızak – yarış akışı, kod paneli, dağ evi, dükkân, ayarlar */
{
  /* Öğretmen kodunu buradan değiştirebilirsin */
  const OGRETMEN_KODU = '1925';
  const { LEVELS, ETAP, MOD, ATES, judge, sina } = PK, $ = i => document.getElementById(i), B = document.body, esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), bekle = ms => new Promise(r => setTimeout(r, ms)), sec = a => a[Math.floor(Math.random() * a.length)];
  const YILDIZ = d => `<svg viewBox="0 0 24 24" class="${d ? 'd' : ''}"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.7l-6.4 3.6 1.6-7.1L1.8 9.4 9 8.6z"/></svg>`;
  const IKON = { K: '<svg viewBox="0 0 20 20"><path fill="#66767e" d="M2 16 5 7l5-4 5 3 3 10z"/></svg>', C: '<svg viewBox="0 0 20 20"><path fill="#0f6b8c" d="m0 9 4-3 3 3 4-4 3 3 6-2v6l-5 2-3-2-4 3-3-3-5 2z"/></svg>', P: '<svg viewBox="0 0 20 20"><path fill="#b97a40" d="M3 5h14v11H3z"/><path fill="#fff" d="M8 5h4v11H8z"/></svg>', S: '<svg viewBox="0 0 20 20"><path fill="#0f3a46" d="M3 9l2-4 2 2h6l3-2 1 4-2 1v6h-2v-4H8v4H6v-5z"/></svg>', E: '<svg viewBox="0 0 20 20"><path fill="#d9322b" d="m1 10 9-8 9 8h-3v8H4v-8z"/></svg>' };
  const RAKIP = [{ ad: 'Kuzey', css: '#0e8f8a', renk: 0x0e8f8a, atki: 0xffffff, irk: 8, yuk: 0x0b5c5a }, { ad: 'Ayla', css: '#7a4fb5', renk: 0x7a4fb5, atki: 0xf4c542, irk: 12, ahsap: 0xc99a6a, yuk: 0x4c2f7a }, { ad: 'Bora', css: '#c26a12', renk: 0xd97a1c, atki: 0x22454f, irk: 14, ahsap: 0x8a5a36, yuk: 0x6b3a0a }];
  const LAF = [['print("Hop!")', 'yol = 12', 'if buz > 5:', 'adet = 3 * 4'], ['for i in range(5):', 'while enerji > 0:', 'takim.append("Rüzgâr")', 'elif hava == "tipi":'], ['def slalom(adim):', 'return hiz * 2', 'for ad, y in d.items():', '[x * 2 for x in sure]'], ['ort = sum(v) / len(v)', 'w += hata * 0.1', 'fark = abs(x - k)', 'if fark < rekor:']];
  const KIZAK = [{ ad: 'Ahşap kızak', f: 0, h: 1, s: 'İlk kızağın. Ağır ama sadık.' }, { ad: 'Meşe yarışçı', f: 300, h: 1.07, s: 'Yüzde 7 daha hızlı.', q: { ahsap: 0x7c3f22, koyu: 0x3d1f12, yuk: 0xd9a441 } }, { ad: 'Buz mavisi', f: 700, h: 1.14, s: 'Yüzde 14 daha hızlı, hafif gövde.', q: { ahsap: 0x6fc3dd, koyu: 0x1c6f8e, yuk: 0xffffff } }, { ad: 'Kutup şampiyonu', f: 1400, h: 1.22, s: 'Yüzde 22 daha hızlı. Rakipler tozunu yutar.', q: { ahsap: 0x24262c, koyu: 0xd9322b, yuk: 0xf4c542 } }];
  const KOPEK = [{ ad: 'Bölgenin takımı', f: 0, h: 1, e: 1, i: 1, s: 'Her etapta o yörenin köpekleri.' }, { ad: 'Haski takımı', irk: 10, f: 350, h: 1.06, e: 1, i: .8, s: 'Hızlı koşar, soğuğa alışkın.' }, { ad: 'Malamut takımı', irk: 9, f: 600, h: 1.03, e: .55, i: .8, s: 'Güçlü; enerjisi yarı hızda azalır.' }, { ad: 'Samoyed takımı', irk: 12, f: 800, h: 1.05, e: .85, i: .35, s: 'Kalın tüylü; neredeyse hiç üşümez.' }, { ad: 'Kızıl şampiyonlar', irk: 15, f: 1500, h: 1.13, e: .65, i: .55, s: 'Hem hızlı hem dayanıklı.' }];
  const ICECEK = [['Çay', 10, { isi: 35 }], ['Kahve', 15, { isi: 25, turbo: 6 }], ['Salep', 20, { isi: 60 }], ['Sıcak çorba', 25, { isi: 40, en: 40 }]];

  /* ---------- kayıt ---------- */
  const KEY = 'pykizak-v2'; let db = { ad: '', y: {}, para: 60, kizak: 0, kopek: 0, kizaklar: [0], kopekler: [0], mama: 1, termos: 1, acik: 0, son: 0, kayit: null, a: {} };
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v) Object.assign(db, v); else db.ad = JSON.parse(localStorage.getItem('pykizak-v1'))?.ad || ''; } catch { }
  const A = db.a = Object.assign({ efekt: 70, muzik: 35, kalite: matchMedia('(pointer:coarse)').matches ? 1 : 2, kar: 100, zaman: 'oto', rakip: 1, firtina: 1, hiz: 1, yazi: 16, oto: 0, haber: 1, giris: matchMedia('(pointer:coarse)').matches ? 'surukle' : 'yaz' }, db.a), save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { } };

  /* ---------- ses ---------- */
  let ac = null, ruz = null; const ctx = () => ac ||= new (window.AudioContext || window.webkitAudioContext)();
  function nota(f, d = .12, t = 'sine', v = .12, w = 0, m = 0) { const g0 = (m ? A.muzik : A.efekt) / 70; if (!g0) return; try { ctx(); const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + w; o.type = t; o.frequency.setValueAtTime(f[0] ?? f, s); if (f[1]) o.frequency.exponentialRampToValueAtTime(f[1], s + d); g.gain.setValueAtTime(m ? .0001 : v * g0, s); if (m) g.gain.linearRampToValueAtTime(v * g0, s + d * .3); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); } catch { } }
  const hav = (w = 0) => { nota([420, 190], .11, 'sawtooth', .07, w); nota([460, 200], .1, 'sawtooth', .06, w + .15); }, ulu = () => { nota([300, 620], .7, 'triangle', .07); nota([620, 330], 1.1, 'triangle', .07, .65); }, kukre = () => { nota([120, 60], .8, 'sawtooth', .12); nota([95, 50], .9, 'square', .05, .1); }, alarm = () => { for (let i = 0; i < 4; i++) nota(i % 2 ? 1320 : 990, .1, 'square', .06, i * .13); };
  const SES = { git: () => nota([180, 120], .09, 'triangle', .06), yan: () => nota([300, 420], .16, 'triangle'), zipla: () => nota([260, 720], .32), al: () => { nota(660, .1); nota(990, .16, 'sine', .12, .09); }, besle: () => hav(), kosum: () => hav(), mola: () => nota([300, 200], .5), yukle: () => nota(520, .2), stop: () => nota([260, 90], .4, 'square', .05), yaz: () => nota(780, .06), komut: () => nota([400, 640], .14, 'triangle') };
  function ruzgar(v) { if (!ac) return; if (!ruz) { const b = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .7; g.gain.value = 0; s.connect(f).connect(g).connect(ac.destination); s.start(); ruz = { g, f }; } ruz.g.gain.setTargetAtTime(v * .16 * A.efekt / 70, ac.currentTime, .4); ruz.f.frequency.setTargetAtTime(320 + v * 500 + Math.random() * 120, ac.currentTime, .6); }
  const GAM = [220, 261.6, 293.7, 329.6, 392, 440, 523.3]; let mz = 0; setInterval(() => { if (!ac || document.hidden || !A.muzik) return; mz++; const k = [0, 2, 1, 3][mz % 4]; nota(GAM[k] / 2, 3.4, 'triangle', .05, 0, 1); nota(GAM[k + 2], 2.6, 'sine', .035, .3, 1); if (mz % 2) nota(sec(GAM) * 2, 1.4, 'sine', .022, 1, 1); }, 2600);

  /* ---------- sahne ---------- */
  const S = Sahne.create($('tuval')); if (!S) { $('giris').querySelector('p').textContent = 'Bu cihazda 3B görüntü açılamadı. Tarayıcıda donanım hızlandırmayı açıp sayfayı yenile.'; $('giris-form').hidden = true; throw new Error('WebGL yok'); }
  let E = null, Y = null, durum = 'menu', gorev = null, token = 0, bt = 0;
  const HIZ = 15.5, HAL = h => { durum = h; B.classList.toggle('sur', h === 'sur'); B.classList.toggle('kodda', !$('panel').hidden); B.classList.toggle('durakta', !$('durak').hidden); };
  function balon(t, ms = 2600) { $('balon').textContent = t; $('balon').hidden = !t; clearTimeout(bt); if (t) bt = setTimeout(() => { $('balon').hidden = true; }, ms); }
  function haber(ad, t, kod) { if (!A.haber) return; const r = RAKIP.find(x => x.ad === ad), d = document.createElement('div'); d.style.setProperty('--c', r ? r.css : '#fff'); d.innerHTML = `${ad ? esc(ad) + ': ' : ''}${esc(t)}${kod ? `<code>${esc(kod)}</code>` : ''}`; $('haber').prepend(d); while ($('haber').children.length > 3) $('haber').lastChild.remove(); setTimeout(() => d.remove(), 6500); }
  async function perde(f) { $('perde').classList.add('kapali'); await bekle(480); f(); await bekle(260); $('perde').classList.remove('kapali'); }

  /* ---------- etap kurulumu ---------- */
  function giy() { S.kizak(KIZAK[db.kizak].q || {}); S.takim(db.kopek ? KOPEK[db.kopek].irk : S.YER[Y ? Y.i : 0].irk); }
  function etapKur(i, ei = 0) {
    if (E) { S.evCik(); E = null; }
    const e = ETAP[i], ev = []; let s = 0; const ek = (tip, o, l = 0) => { s += 205 + Math.random() * 40; ev.push(Object.assign({ tip, s, l }, o)); s += l; }, gl = k => (Math.max(...LEVELS[k].maps.map(m => m.length)) - 1) * S.CELL + 12;
    ek('yol', { t: e.yol[0] }); ek('gecit', { g: e.gecit[0] }, gl(e.gecit[0])); ek('durak', { l2: e.durak[0], n: 0 }); if (e.gecit[1] != null) ek('gecit', { g: e.gecit[1] }, gl(e.gecit[1])); ek('yol', { t: e.yol[1] }); ek('durak', { l2: e.durak[1], n: 1 });
    esyaTemizle(); token++; S.stopAll(); Y = { i, e, ev, len: s + 260, s: 0, v: 0, ei, l: 1, vy: 0, en: 100, isi: 100, turbo: 0, sars: 0, fir: 0, sonraki: 40, dogru: 0, ipucu: 0, cevap: 0, gaz: 1, kazanc: 0, bas: Date.now(), hazir: 2.6, riv: [], uy: 0, gt: .12 + (i % 4) * .13, firAt: Math.random() < .2 + i * .035 ? 6 + Math.random() * 6 : 0 };
    if (ei > 0) { const p = ev[ei - 1]; Y.s = p.s + p.l + 4; Y.sonraki = Y.s + 40; }
    S.etap(i, e.ad); giy(); S.finisKur(Y.len); S.git(-Y.s); const rk = S.rakipler(RAKIP); Y.riv = RAKIP.map((q, k) => ({ q, o: rk[k], s: Y.s + [3, -4, -13][k], x: S.laneX([-1, 3, -1][k]), ei, b: 0, b0: 1, v: 0, son: 0, hf: .955 + k * .022 - Math.random() * .02 }));
    S.gun.sis = 0; S.gun.f = 0; $('panel').hidden = $('durak').hidden = true; S.setPay(0, 0); S.setKapak(false); db.son = i; save(); serit(); HAL('sur'); B.classList.remove('acilis'); gosterge();
    if (ei === 0 && !db.y[i] && !(db.d || {})[i]) dersVer(i); else geriSay(); haber('', `Bu etabın köpekleri: ${db.kopek ? KOPEK[db.kopek].ad : S.IRK[S.YER[i].irk].ad}`);
  }
  function geriSay() { Y.hazir = 2.6; HAL('sur'); balon(`${Y.i + 1}. bölüm: ${Y.e.konu}\n${Y.e.ad}`, 2600); hav(1.9); [0, 1, 2].forEach(k => nota(k === 2 ? 880 : 440, .2, 'square', .05, k * .8 + .3)); }
  /* yarıştan önceki üç adımlık ders */
  async function dersVer(i) {
    const my = token; Y.hazir = 9; HAL('gorev'); balon(`${i + 1}. bölüm: ${Y.e.konu}\nÖnce kısa ders, sonra yarış`, 1500); await bekle(1500);
    for (let k = 0; k < 3; k++) { if (my !== token) return; if (await gorevAc({ t: Y.e.ders[k], ders: k + 1 }) === null || my !== token) return; }
    (db.d ||= {})[i] = 1; save(); Y.turbo = 0; S.setPay(0, 0); geriSay();
  }
  const yuzde = s => Math.min(100, s / Y.len * 100);
  function serit() { $('yolcubuk').innerHTML = Y.ev.map((e, i) => `<i class="${e.tip} ${i < Y.ei ? 'tamam' : ''}" style="left:${yuzde(e.s)}%"></i>`).join('') + Y.riv.map((r, i) => `<b data-r="${i}" style="background:${r.q.css}">${r.q.ad[0]}</b>`).join('') + '<b class="ben">Sen</b>'; $('yolcubuk').querySelector('.ben').textContent = (db.ad || 'S')[0].toLocaleUpperCase('tr'); }
  const siram = () => 1 + Y.riv.filter(r => r.son || r.s > Y.s).length;
  let gt = 0; function gosterge() {
    if (!Y) return; $('sira').textContent = `${siram()}. sıra`; $('para').textContent = db.para; $('hizim').textContent = Y.gaz > 1 ? 'Hızlı' : Y.gaz < 1 ? 'Yavaş' : 'Normal hız'; const h = Math.floor((7 + S.gun.t * (S.gun.t < .7 ? 12 / .7 : 1) * 1 + (S.gun.t >= .7 ? 12 + (S.gun.t - .7) / .3 * 12 - S.gun.t : 0)) * 60); $('saat').textContent = `${String(Math.floor(h / 60) % 24).padStart(2, '0')}:${String(Math.floor(h % 60 / 10) * 10).padStart(2, '0')}`;
    [['enerji', Y.en], ['isi', Y.isi]].forEach(([k, v]) => { $(k).style.width = v + '%'; $(k).className = v < 28 ? 'az' : ''; });
    $('yolcubuk').querySelector('.ben').style.left = yuzde(Y.s) + '%'; Y.riv.forEach((r, i) => { $('yolcubuk').querySelector(`[data-r="${i}"]`).style.left = yuzde(r.s) + '%'; });
    const q = k => $('eylem').querySelector(`[data-e=${k}]`); q('mama').textContent = `Mama (${db.mama})`; q('termos').textContent = `Termos (${db.termos})`; q('mama').disabled = !db.mama || Y.en > 95; q('termos').disabled = !db.termos || Y.isi > 95; q('ates').disabled = Y.isi > 80; q('ates').className = Y.isi < 30 ? 'acil' : ''; q('mama').className = Y.en < 28 && db.mama ? 'acil' : ''; q('firtina').disabled = Y.fir > 0;
  }

  /* ---------- yarış ---------- */
  const esyalar = []; function esyaTemizle() { while (esyalar.length) S.esyaSil(esyalar.pop()); }
  function serp() {
    while (Y.sonraki < Y.s + 125) {
      const s = Y.sonraki, zor = Y.i / 15; Y.sonraki += 13 + Math.random() * 9 - zor * 4; if (Y.ev.some(e => s > e.s - 20 && s < e.s + e.l + 16) || s > Y.len - 12 || s < Y.s + 18) continue;
      const l = Math.floor(Math.random() * 3), z = Math.random(); if (z < .5) for (let k = 0; k < 3; k++) esyalar.push(S.esya('para', l, s + k * 2.6)); else { esyalar.push(S.esya(z < .7 ? 'kaya' : z < .86 ? 'tomruk' : 'kar', l, s)); if (Math.random() < .25 + zor * .4) esyalar.push(S.esya(sec(['kaya', 'kar', 'para']), (l + 1 + Math.floor(Math.random() * 2)) % 3, s + 1)); }
    }
  }
  const seritDeg = d => { if (durum === 'sur' && Y.l + d >= 0 && Y.l + d <= 2) { Y.l += d; nota([300, 380], .08, 'triangle', .04); } }, zipla = () => { if (durum === 'sur' && S.ben().jy <= 0) { Y.vy = 8.2; nota([260, 620], .25); } };
  const gazla = d => { if (durum !== 'sur') return; const l = [.55, 1, 1.28], n = Math.max(0, Math.min(2, l.indexOf(Y.gaz) + d)); if (l[n] === Y.gaz) return; Y.gaz = l[n]; d > 0 ? (nota([300, 520], .16, 'triangle', .07), hav()) : nota([420, 220], .2, 'triangle', .07); balon(['Yavaş', 'Normal hız', 'Hızlı!'][n], 700); gosterge(); };
  const acikPencere = () => document.querySelector('dialog[open]');
  function firtina(sn, guc = .85) { Y.fir = sn; S.gun.sis = guc; balon('Tipi çıktı! Görüş düşüyor, paralar iki kat.'); }
  S.setTik(dt => {
    ruzgar(!Y ? .2 : S.gun.f * 1.2 + (durum === 'sur' ? .25 : .1)); if (!Y) { S.gun.t = .3; return; }
    if (A.zaman === 'gunduz') S.gun.t = .3; else if (A.zaman === 'gece') S.gun.t = .85; else { if (durum === 'sur' || durum === 'ev') Y.gt += dt / 105 * (S.gun.gece > .5 ? 2.4 : 1); if (durum === 'gorev' && Y.gt % 1 > .72) Y.gt += dt / 40; S.gun.t = Y.gt % 1; }
    if (acikPencere() || document.hidden) { S.ben().run = 0; return; }
    const b = S.ben(), eq = KIZAK[db.kizak], kq = KOPEK[db.kopek];
    /* rakipler */
    if (Y.hazir > 0) Y.riv.forEach(r => { r.o.x = r.x; r.o.z = -r.s; r.o.run = 0; });
    if (Y.hazir <= 0) for (const r of Y.riv) {
      const ev = Y.ev[r.ei]; r.o.run = 0; if (r.son) { r.s = Math.min(r.s + 6 * dt, Y.len + 16); }
      else if (r.b > 0) { if (Y.ei >= r.ei || durum === 'bitti') { r.b -= dt * (gorev || durum === 'ev' ? 1 : .6); if (r.b <= 0) { const e = Y.ev[r.ei]; r.s = Math.max(r.s, e.s + (e.tip === 'gecit' ? 6 : 0)); r.ei++; haber(r.q.ad, 'kodunu çözdü, yola çıktı!'); } else if (Math.random() < dt * .05) haber(r.q.ad, 'yazıyor', sec(LAF[Y.e.mod])); } }
      else { const f = r.s - Y.s, v = HIZ * r.hf * A.rakip * (f > 90 ? .62 : f < -60 ? 1.18 : 1) * (S.gun.gece > .5 ? .75 : 1) * (Y.fir > 0 ? .8 : 1); r.v += (v - r.v) * Math.min(1, dt * 2); r.s += r.v * dt; r.o.run = 1; if (ev && r.s >= ev.s) { r.s = ev.s; r.v = 0; r.b0 = r.b = MOD[Y.e.mod].sure * (.55 + Math.random() * .75) * (ev.tip === 'yol' ? 1 : 1.7) / A.rakip; } if (r.s >= Y.len) { r.son = Date.now(); if (durum !== 'bitti') haber(r.q.ad, 'varış çizgisini geçti!'); } if (Math.abs(f) < 10 && durum === 'sur' && Math.random() < dt * .12) balon(`${r.q.ad}: ${sec(['Selam! Yolun açık olsun!', 'Kolay gelsin, seni geçiyorum!', 'İlerideki durakta çay var!', 'Döngüyü unutma, ben gittim!'])}`); }
      r.o.x = r.x; r.o.z = -(r.s - (r.b > 0 ? [2, 0, 9][Y.riv.indexOf(r)] : 0));
    }
    Y.uy -= dt; gt -= dt; if (gt <= 0) { gt = .25; gosterge(); if (gorev) rakipCiz(); }
    if (durum === 'ev') return evTik(dt); if (durum !== 'sur') return;
    if (Y.hazir > 0) { Y.hazir -= dt; b.run = 0; return; }
    /* oyuncu */
    if (Y.fir > 0) { Y.fir -= dt; if (Y.fir <= 0) { S.gun.sis = 0; haber('', 'Tipi dindi.'); } } else if (Y.firAt > 0 && A.firtina) { Y.firAt -= dt; if (Y.firAt <= 0) firtina(15 + Y.i * .5, .6 + Y.i * .02); }
    Y.en = Math.max(0, Y.en - dt * .55 * kq.e * (Y.gaz > 1 ? 1.9 : Y.gaz < 1 ? .5 : 1)); Y.isi = Math.max(0, Y.isi - dt * (Y.fir > 0 ? 2.6 : .32 + S.gun.gece * .8) * kq.i); if (Y.en <= 0 && Y.uy <= 0) { Y.uy = 9; balon('Köpekler çok yoruldu. Mama ver!'); }
    if (S.gun.gece > .5 && !Y.gec) { Y.gec = 1; balon('Gece oldu. Fener yandı, kızak yavaşladı.'); } if (S.gun.gece < .1) Y.gec = 0;
    if (Y.turbo > 0) Y.turbo -= dt; if (Y.sars > 0) Y.sars -= dt;
    const hedef = HIZ * Y.gaz * eq.h * kq.h * (Y.en < 5 ? .55 : Y.en < 28 ? .82 : 1) * (Y.isi < 25 ? .82 : 1) * (S.gun.gece > .5 ? .72 : 1) * (Y.fir > 0 ? .85 : 1) * (Y.turbo > 0 ? 1.55 : 1) * (Y.sars > 0 ? .3 : 1); Y.v += (hedef - Y.v) * Math.min(1, dt * 2.6); Y.s += Y.v * dt;
    if (A.oto) { const o = esyalar.filter(q => q.s > Y.s && q.s < Y.s + 16), kot = l => o.some(q => q.l === l && q.tip !== 'para' && q.s < Y.s + 12) ? 9 : o.some(q => q.l === l && q.tip === 'para') ? -1 : 0; const l = [Y.l, Y.l - 1, Y.l + 1].filter(x => x >= 0 && x <= 2).sort((p, q) => kot(p) - kot(q))[0]; if (kot(l) < kot(Y.l)) Y.l = l; }
    const tx = S.laneX(Y.l), dx = tx - b.x; b.x += dx * Math.min(1, dt * 7); b.yaw = -Math.max(-1, Math.min(1, dx)) * .28; if (Y.vy || b.jy > 0) { b.jy += Y.vy * dt; Y.vy -= 19 * dt; if (b.jy <= 0) { b.jy = 0; Y.vy = 0; S.burst(b.x, .2, b.z + 1, 0xffffff, 8, 1.5); } } b.z = -Y.s; b.run = Y.turbo > 0 || Y.gaz > 1 ? 1.2 : Y.gaz < 1 ? .8 : 1;
    serp(); for (let i = esyalar.length - 1; i >= 0; i--) { const q = esyalar[i]; if (q.s < Y.s - 14) { S.esyaSil(q); esyalar.splice(i, 1); continue; } if (q.vur || Math.abs(q.s - Y.s) > 1.3 || Math.abs(S.laneX(q.l) - b.x) > 1.35) continue;
      if (q.tip === 'para') { const p = Y.fir > 0 ? 4 : 2; db.para += p; Y.kazanc += p; nota(1050, .07, 'sine', .07); S.burst(b.x, 1, b.z, 0xffc93a, 4); S.esyaSil(q); esyalar.splice(i, 1); } else if (b.jy < (q.tip === 'tomruk' ? .3 : q.tip === 'kar' ? .5 : 1.1)) { q.vur = 1; Y.sars = q.tip === 'kaya' ? 1.1 : .7; Y.en = Math.max(0, Y.en - 4); S.burst(b.x, .5, b.z - .5, 0xffffff, 16, 3); nota([200, 70], .3, 'square', .06); balon(q.tip === 'kaya' ? 'Kayaya sürttün!' : q.tip === 'tomruk' ? 'Tomruğa zıplaman gerekirdi!' : 'Kar yığınına girdin!', 1200); q.g.visible = q.tip !== 'kar'; } }
    if (Y.isi < 7) return atesYak(); const ev = Y.ev[Y.ei]; if (ev && Y.s >= ev.s) { Y.s = ev.s; b.z = -Y.s; olay(ev); } else if (Y.s >= Y.len) bitir();
  });

  /* ---------- yol olayları ---------- */
  const OLAY = { kurt: ['Kurtlar!', ulu], ayi: ['Ayı!', kukre], agac: ['Yol kapalı!', () => nota([180, 60], .5, 'square', .07)], cig: ['Kar kayıyor!', () => nota([90, 40], 1.4, 'sawtooth', .1)], firtina: ['Tipi bastırdı!', () => nota([500, 200], 1.2, 'triangle', .06)], duello: ['Kod düellosu!', () => { nota(523, .12, 'square', .05); nota(784, .2, 'square', .05, .14); }], ates: ['Köpekler üşüdü!', () => nota([300, 200], .5)] };
  function dur() { const b = S.ben(); Y.v = 0; b.run = 0; b.jy = 0; Y.vy = 0; b.yaw = 0; b.x = S.laneX(Y.l); HAL('gorev'); }
  async function olay(ev) {
    dur(); const my = ++token;
    if (ev.tip === 'durak') return durakGir(ev);
    if (ev.tip === 'gecit') { const L = LEVELS[ev.g]; Y.l = L.lane ?? 1; S.gecit(L, 0, ev.s); balon('Zorlu geçit!\nKızağı kodla geçir.'); nota(440, .15); nota(587, .2, 'sine', .1, .15); await bekle(1100); if (my !== token) return; const n = await gorevAc({ gecit: L, ev }); if (n === null) return; Y.s = ev.s + (L.maps[n.vi].length - 1) * S.CELL; Y.l = n.lane; S.gecitBitir(); giy(); return devam(ev); }
    const t = ev.t, o = OLAY[t.e]; S.olayKur(t.e); if (t.e === 'firtina') S.gun.sis = .95; if (t.e === 'duello') { const r = [...Y.riv].sort((a, b) => Math.abs(a.s - Y.s) - Math.abs(b.s - Y.s))[0]; balon(`${r.q.ad} sana meydan okuyor!`); } else balon(o[0]); o[1](); await bekle(1100); if (my !== token) return;
    if (await gorevAc({ t }) === null) return; if (t.e === 'firtina') S.gun.sis = 0; if (t.e === 'kurt') hav(); await S.olaySon(); if (my !== token) return; devam(ev);
  }
  function devam(ev) { if (ev) { Y.ei++; db.kayit = { i: Y.i, ei: Y.ei }; save(); serit(); } S.ben().z = -Y.s; Y.sonraki = Math.max(Y.sonraki, Y.s + 25); S.setPay(0, 0); HAL('sur'); if (Y.turbo > 0) balon('Turbo!', 1200); hav(); }
  async function atesYak() { dur(); const my = ++token; S.olayKur('ates'); balon('Köpekler üşüdü! Ateş yak.'); OLAY.ates[1](); await bekle(1000); if (my !== token) return; Y.at = (Y.at ?? -1) + 1; if (await gorevAc({ t: ATES[Y.e.mod][Y.at % 2] }) === null) return; Y.isi = 100; await S.olaySon(); if (my !== token) return; devam(); }

  /* ---------- dağ evi ---------- */
  function durakGir(ev) { E = { ev, k: 0, mola: 0, cal: 0 }; perde(() => { S.gun.sis = 0; Y.fir = 0; S.ev(RAKIP); S.evOtur(ev.n ? 'cam' : 'bahce'); S.setPay(0, 0); $('durak').hidden = false; $('durak-ad').textContent = `${Y.e.ad} Dağ Evi`; HAL('ev'); durakCiz(ev.n ? 'cam' : 'bahce'); nota(660, .15); nota(880, .3, 'sine', .1, .14); }); }
  function durakCiz(o) {
    if (o) E.o = o; document.querySelectorAll('#durak [data-o]').forEach(b => b.classList.toggle('secili', b.dataset.o === E.o)); $('icecekler').innerHTML = '<b>İç</b>' + ICECEK.map((c, i) => `<button data-i="${i}" ${db.para < c[1] ? 'disabled' : ''}>${c[0]} ${c[1]}</button>`).join('');
    const n = E.ev.l2.length, a = $('durak-ana'); a.className = 'ana' + (E.cal ? ' calan' : ''); a.textContent = E.k < n ? `Kod görevi ${E.k + 1} / ${n}` : E.cal ? 'Kızağı topla, yola çık!' : 'Hemen yola çık';
    $('durak-yazi').textContent = E.k < n ? 'Yola çıkabilmek için ustanın kod görevlerini çöz.' : E.cal ? 'Alarm çalıyor! Köpekleri ve kızağı topla.' : `Manzaranın tadını çıkar. Alarma ${Math.ceil(E.mola)} saniye.`;
  }
  function evTik(dt) { Y.riv.forEach((r, i) => S.evMisafir(i, r.ei === Y.ei && r.b > 0)); Y.isi = Math.min(100, Y.isi + dt * 3); Y.en = Math.min(100, Y.en + dt * 1.5); if (E.k >= E.ev.l2.length && !E.cal && !gorev) { const o = Math.ceil(E.mola); E.mola -= dt; if (E.mola <= 0) { E.cal = 1; durakCiz(); } else if (Math.ceil(E.mola) !== o) durakCiz(); } if (E.cal) { E.zil = (E.zil || 0) - dt; if (E.zil <= 0) { E.zil = 1.3; alarm(); } } }
  $('durak').onclick = async e => {
    const b = e.target.closest('button'); if (!b || !E) return; if (b.dataset.o) { S.evOtur(b.dataset.o); return durakCiz(b.dataset.o); }
    if (b.dataset.i) { const c = ICECEK[b.dataset.i]; db.para -= c[1]; save(); Y.isi = Math.min(100, Y.isi + (c[2].isi || 0)); Y.en = Math.min(100, Y.en + (c[2].en || 0)); if (c[2].turbo) Y.turbo += c[2].turbo; nota([700, 500], .3, 'sine', .07); balon(`${c[0]} geldi. ${c[2].turbo ? 'Yola turbo hızla çıkacaksın.' : c[2].en ? 'Hem ısındın hem doydun.' : 'İçin ısındı.'}`); return durakCiz(); }
    if (b.id === 'durak-dukkan') return dukkan();
    if (b.id === 'durak-ana') { if (E.k < E.ev.l2.length) { const my = ++token, r = await gorevAc({ t: E.ev.l2[E.k] }); if (r === null || my !== token && !r) return; E.k++; if (E.k === E.ev.l2.length) E.mola = 25; HAL('ev'); S.setPay(0, 0); durakCiz(); } else { const ev = E.ev; HAL('gecis'); await perde(() => { $('durak').hidden = true; S.evCik(); E = null; giy(); S.git(-Y.s); devam(ev); }); } }
  };

  /* ---------- kod paneli ---------- */
  const kod = $('kod'); let G = null, hatasat = 0, onsat = 0, eski = {}, busy = false;
  const RE = /(#.*)|([fF]?"(?:\\.|[^"\\\n])*"?|[fF]?'(?:\\.|[^'\\\n])*'?)|(\b(?:if|elif|else|for|while|in|not|and|or|def|return|break|continue|pass|True|False|None|global)\b)|(\b\d+(?:\.\d+)?\b)|(_{3,})|([\p{L}_][\p{L}\p{N}_]*)(?=\s*\()|([\p{L}_][\p{L}\p{N}_]*)/gu;
  const boya = s => { let o = '', p = 0; for (const m of s.matchAll(RE)) { o += esc(s.slice(p, m.index)); const c = m[1] ? 'y' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'm' : m[5] ? 'b' : m[6] ? 'f' : ''; o += c ? `<span class="${c}">${esc(m[0])}</span>` : esc(m[0]); p = m.index + m[0].length; } return o + esc(s.slice(p)); };
  const Blk = Blok.kur({ kutu: $('blok'), panel: $('panel'), kod, boya, mesgul: () => busy || !G, degis: yalniz => { if (!yalniz) hatasat = 0; ciz(); }, ses: v => v ? nota([420, 640], .09, 'triangle', .08) : nota([300, 200], .1, 'triangle', .05) });
  /* sürükle bırak ile klavye arasında geçiş; ikisi de aynı kodu düzenler */
  function girisCiz() { if (!G) return; const t = G.t?.t, tek = t === 'tahmin' || t === 'ornek' || t === 'sirala', s = t === 'sirala' || !tek && A.giris === 'surukle'; $('giris-turu').hidden = tek; document.querySelectorAll('#giris-turu button').forEach(b => { b.classList.toggle('secili', b.dataset.g === A.giris); b.setAttribute('aria-pressed', b.dataset.g === A.giris); }); $('blok').hidden = !s; $('editor').hidden = s; $('komutlar').hidden = s; $('panel').classList.toggle('parcali', s); const mob = innerWidth <= 860; S.setPay(mob ? 0 : $('panel').offsetWidth, mob ? $('panel').offsetHeight : 0); ciz(); }
  $('giris-turu').onclick = e => { const g = e.target.closest('button')?.dataset.g; if (!g || busy) return; A.giris = g; save(); girisCiz(); if (g === 'yaz') { kod.focus({ preventScroll: true }); kod.setSelectionRange(kod.value.length, kod.value.length); } };
  function ciz() { const a = kod.value.split('\n'), c = i => i + 1 === hatasat ? 'hata' : i + 1 === onsat ? 'on' : ''; $('renk').innerHTML = a.map((s, i) => `<span class="sat ${c(i)}">${boya(s) || ' '}</span>`).join(''); $('satirlar').innerHTML = a.map((_, i) => `<span class="${c(i)}">${i + 1}</span>`).join(''); kod.style.width = $('renk').offsetWidth + 'px'; Blk.ciz(hatasat, onsat); }
  const degisti = () => { hatasat = 0; ciz(); }; kod.addEventListener('input', degisti);
  function ekle(t) { kod.focus(); if (!document.execCommand('insertText', false, t)) { kod.setRangeText(t, kod.selectionStart, kod.selectionEnd, 'end'); degisti(); } } const sil = () => document.execCommand('delete') || (kod.setRangeText('', kod.selectionStart, kod.selectionEnd, 'end'), degisti());
  kod.addEventListener('keydown', e => { const s = kod.selectionStart, v = kod.value, ls = v.lastIndexOf('\n', s - 1) + 1, bas = v.slice(ls, s);
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); calistir(); } else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ekle('    '); } else if (e.key === 'Tab') { e.preventDefault(); const n = /^ {1,4}/.exec(v.slice(ls)); if (n) { kod.setSelectionRange(ls, ls + n[0].length); sil(); kod.setSelectionRange(s - n[0].length, s - n[0].length); } }
    else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ekle('\n' + /^ */.exec(bas)[0] + (/:\s*(#.*)?$/.test(bas) ? '    ' : '')); } else if (e.key === 'Backspace' && s === kod.selectionEnd && bas && /^ +$/.test(bas) && bas.length % 4 === 0) { e.preventDefault(); kod.setSelectionRange(s - 4, s); sil(); } });
  function komutEkle(c) { const s = kod.selectionStart, v = kod.value, ls = v.lastIndexOf('\n', s - 1) + 1; let le = v.indexOf('\n', s); if (le < 0) le = v.length; const sat = v.slice(ls, le), bos = /_{3,}/.exec(v); if (bos) { kod.setSelectionRange(bos.index, bos.index + bos[0].length); return ekle(c); } let ind = /^ */.exec(sat)[0]; if (/:\s*$/.test(sat)) ind += '    '; if (/^(else|elif)/.test(c)) ind = ind.slice(4); if (sat.trim()) { kod.setSelectionRange(le, le); ekle('\n' + ind); } else { kod.setSelectionRange(ls, le); if (sat) sil(); if (ind) ekle(ind); } ekle(c.replace(/\n {4,}/g, '\n' + ind + '    ')); }
  function mini() { if (!G.gecit) return; const m = G.gecit.maps[G.vi]; $('mini').querySelector('figcaption').textContent = G.gecit.maps.length > 1 ? 'Örnek yol: her denemede değişebilir' : 'Kuş bakışı yol: üst sıra sol şerit, alt sıra sağ şerit'; $('izgara').innerHTML = m.map((s, r) => [0, 1, 2].map(l => { const me = G.kon[0] === r && G.kon[1] === l, ch = s[l] === 'P' && G.al.has(r + ',' + l) ? '.' : s[l]; return `<i class="${me ? 'kizak' : r === m.length - 1 ? 'son' : ''}">${me ? IKON.S : r === m.length - 1 && l === 1 ? IKON.E : IKON[ch] || ''}</i>`; }).join('') + `<b>${r}</b>`).join(''); }
  function rakipCiz() { $('rakipler').innerHTML = Y.riv.map(r => { const w = r.b > 0 && r.ei <= Y.ei; return `<div style="--c:${r.q.css}">${r.q.ad}<br>${r.son ? 'Bitirdi' : w ? 'kod yazıyor' : r.ei > Y.ei ? 'önde gidiyor' : 'yolda'}<i><b style="width:${w ? (1 - r.b / r.b0) * 100 : r.ei > Y.ei || r.son ? 100 : 0}%"></b></i></div>`; }).join(''); }
  const TUR = { ornek: 'Örneği çalıştır', eksik: 'Eksik kod', hata: 'Hatalı kod', yaz: 'Kodu yaz', sirala: 'Satırları sırala', tahmin: 'Çıktıyı tahmin et' };
  /* bölüm içindeki yerimiz: 3 ders adımı, sonra yol, geçit ve durak görevleri */
  function asamaCiz(o) {
    const l = [1, 2, 3].map(() => 'Ders'); let su = o.ders ? o.ders - 1 : -1; Y.ev.forEach((ev, i) => { const n = ev.tip === 'durak' ? ev.l2.length : 1; if (!o.ders && i === Y.ei && !ATES.flat().includes(o.t)) su = l.length + (E ? E.k : 0); for (let k = 0; k < n; k++) l.push({ yol: 'Yol', gecit: 'Geçit', durak: 'Durak' }[ev.tip]); });
    $('asama').innerHTML = `<b>${Y.i + 1}. bölüm: ${esc(Y.e.konu)}</b><span>${su < 0 ? 'Ek görev' : `Aşama ${su + 1} / ${l.length} (${l[su]})`}</span><div>${l.map((x, i) => `<i class="${su < 0 ? '' : i < su ? 'tamam' : i === su ? 'simdi' : ''}"></i>`).join('')}</div>`;
  }
  function gorevAc(o) {
    return new Promise(bit => {
      const g = o.gecit, t = o.t; G = gorev = { ...o, bit, h: 0, vi: 0, kon: [0, g?.lane ?? 1], al: new Set(), cevap: 0 }; hatasat = onsat = 0; const e = Y.e;
      $('tur').textContent = g ? 'Zorlu geçit' : TUR[t.t]; $('ad').textContent = g ? g.ad : t.b; asamaCiz(o); $('soru').textContent = g ? `${g.hikaye} ${g.gorev}` : t.s; $('konu').textContent = `Konu: ${g ? g.kavram : e.konu}`; $('ders-metin').textContent = g?.ders || e.kural; $('ders-ornek').innerHTML = boya(g?.ornek || e.kalip); $('ders').open = !o.ders && innerWidth > 860 && !!(g && g.ders); $('ders').hidden = o.ders === 1;
      $('mini').hidden = !g; const p = t?.p; $('hazir').hidden = !p; if (p) $('hazir').innerHTML = `Bunlar hazır, sen yazma${p.length > 1 ? ' (kod başka değerlerle de denenir)' : ''}:<code>${esc(p[0])}</code>`;
      const f = t && ['sirala', 'tahmin'].includes(t.t); $('secim').hidden = t?.t !== 'tahmin'; kod.readOnly = t?.t === 'tahmin'; kod.value = g ? g.basla : t.t === 'sirala' ? '' : t.k; $('alt').hidden = t?.t === 'tahmin'; $('calistir').hidden = t?.t === 'tahmin'; $('sifirla').hidden = !!f;
      if (t?.t === 'sirala') { const l = t.c.split('\n').map((s, i) => [s, i]); do l.sort(() => Math.random() - .5); while (l.every((x, i) => x[1] === i)); kod.value = l.map(x => x[0]).join('\n'); } if (t?.t === 'tahmin') { G.sec = [...t.o].sort(() => Math.random() - .5); G.yok = new Set(); siraCiz(); }
      const c = g ? g.cmd : f ? [] : (t.f || []).map(x => x + '()'); $('komutlar').innerHTML = c.map((x, i) => `<button data-k="${i}">${esc(x.split('\n')[0])}</button>`).join(''); G.cmd = c;
      odul(); $('sonuc').hidden = true; $('cikti').textContent = ''; $('degisken').innerHTML = ''; $('calistir').textContent = 'Çalıştır'; busy = false; ipYaz(); rakipCiz(); $('panel').hidden = false; $('panel').scrollTop = 0; HAL('gorev'); if (E) durum = 'ev'; const mob = innerWidth <= 860; Blk.ac(g ? 'yaz' : t.t, g ? g.basla : t.k, g ? g.cozum : t.c); girisCiz(); mini(); if (!$('editor').hidden && !mob && !f) { kod.focus({ preventScroll: true }); kod.setSelectionRange(kod.value.length, kod.value.length); }
    });
  }
  const deger = () => G.cevap ? 0 : G.ders ? 10 : Math.max(5, (G.gecit ? 1.6 : 1) * MOD[Y.e.mod].para - G.h * 8), odul = () => { $('odul').textContent = `${Math.round(deger())} para`; };
  function siraCiz() { $('secim').innerHTML = G.sec.map((s, i) => `<button class="sec ${G.yok.has(s) ? 'yok' : ''}" data-s="${i}" ${G.yok.has(s) ? 'disabled' : ''}>${esc(s)}</button>`).join(''); }
  $('secim').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; const s = G.sec[b.dataset.s]; if (sina(G.t, s).ok) return cozuldu(); G.yok.add(s); siraCiz(); SES.stop(); hataMesaj({ msg: sina(G.t, s).msg }); };
  $('komutlar').onmousedown = e => e.preventDefault(); $('komutlar').onclick = e => { const b = e.target.closest('button'); if (b) komutEkle(G.cmd[b.dataset.k]); };
  $('sifirla').onclick = () => { if (busy) return; const b = G.gecit ? G.gecit.basla : G.t.k; if ($('editor').hidden) Blk.bastan(b); else { kod.focus(); kod.select(); b ? ekle(b) : sil(); } $('sonuc').hidden = true; };
  function mesaj(h, c = '') { const s = $('sonuc'); s.innerHTML = h; s.className = c; s.hidden = false; s.scrollIntoView({ block: 'nearest' }); }
  const ipYaz = () => { $('ipucu').textContent = G.h < 3 ? `İpucu (${3 - G.h})` : 'Doğru cevabı göster'; };
  function ipucuVer() {
    if (busy) return; if (G.h >= 3) return cevapVer(); const l = G.gecit ? G.gecit.ipucu : G.t.h; let m;
    if (G.h === 0) m = `<strong>Konunun kuralı:</strong> ${esc(G.gecit?.ders || Y.e.kural)}<pre>${esc(G.gecit?.ornek || Y.e.kalip)}</pre>`; else m = esc(l[G.h - 1]); if (G.h === 2 && G.t?.t === 'tahmin') { const y = G.sec.find(s => s !== G.t.o[0] && !G.yok.has(s)); if (y != null) { G.yok.add(y); siraCiz(); m += ' Yanlış seçeneklerden birini de eledim.'; } }
    G.h++; Y.ipucu++; mesaj(`<b>İpucu ${G.h} / 3</b>${m}`, 'ip'); ipYaz(); odul(); nota(620, .12);
  }
  $('ipucu').onclick = ipucuVer;
  function cevapVer() { G.cevap = 1; odul(); const c = G.gecit ? G.gecit.cozum : G.t.c; mesaj(`<b>Doğru cevap</b><pre>${G.t?.t === 'tahmin' ? esc(G.t.o[0]) : esc(c)}</pre>Bunu incele; aynı fikri ileride yine kullanacaksın.<br><button id="cevap-yaz">Cevabı yerleştir ve devam et</button>`, 'ip'); $('cevap-yaz').onclick = () => { if (G.t?.t === 'tahmin') return cozuldu(); kod.value = c; degisti(); calistir(); }; }
  function hataMesaj(r) { hatasat = r.line || 0; ciz(); const g = !['Parantez', 'Eşittir', 'SonsuzDöngü', 'Hata', 'Eksik', 'Sis'].includes(r.py); mesaj(`<b>${r.line ? r.line + '. satır: ' : ''}${esc(r.msg)}</b>${r.py && g ? `<code>Python bu hataya ${r.py} der.</code>` : ''}${r.vi > 0 && !r.py ? 'Kodun ilk yolda çalıştı ama bu yolda takıldı. Her yola uyan bir kod yazmalısın.' : ''}${r.bek != null ? `${r.pre ? `Denenen değerler:<pre>${esc(r.pre)}</pre>` : ''}Beklenen:<pre>${esc(r.bek || '(hiçbir şey)')}</pre>Senin sonucun:<pre>${esc(r.out || '(hiçbir şey)')}</pre>` : ''}${G.h < 3 ? '' : '<br>'}`); if (G.h >= 3 && !G.cevap) setTimeout(() => { if (gorev === G && !busy) cevapVer(); }, 2600); }
  function degiskenler(v) { $('degisken').innerHTML = Object.entries(v).map(([k, x]) => `<div class="${eski[k] !== x ? 'yeni' : ''}"><b>${esc(k)}</b><span>${esc(x)}</span></div>`).join(''); eski = v; }
  let kt = 0;
  function durdur() { kt++; busy = false; onsat = 0; S.stopAll(); $('calistir').textContent = 'Çalıştır'; if (G?.gecit) { S.gecitSifir(); G.kon = [0, G.gecit.lane ?? 1]; G.al = new Set(); mini(); } ciz(); }
  async function calistir() {
    if (!G || G.t?.t === 'tahmin') return; if (busy) return durdur(); if (innerWidth <= 860) kod.blur(); const g = G.gecit, src = kod.value, r = g ? judge(g, src) : sina(G.t, src), my = ++kt, me = G; busy = true; hatasat = onsat = 0; eski = {}; $('sonuc').hidden = true; $('cikti').textContent = ''; $('degisken').innerHTML = ''; $('calistir').textContent = 'Durdur'; S.setHiz(A.hiz);
    if (g) { const d = r.vi !== G.vi; G.vi = r.vi; G.kon = [0, g.lane ?? 1]; G.al = new Set(); if (d) { S.gecit(g, r.vi, G.ev.s); balon('Yol değişti!'); } else S.gecitSifir(); mini(); hav(); await bekle(d ? 800 : 300); }
    let out = ''; const say = r.ev.length, hz = A.hiz * (say > 80 ? 2 : 1);
    for (const e of r.ev) { if (my !== kt) return;
      if (e.k === 'satir') { if (e.line) onsat = e.line; ciz(); degiskenler(e.vars); if (g) S.ben().run = 0; await bekle(130 / hz); continue; } if (e.line !== onsat) { onsat = e.line; ciz(); } SES[e.k]?.();
      if (e.k === 'yaz' || e.k === 'komut') { out += (e.k === 'komut' ? '▸ ' : '') + e.t + '\n'; $('cikti').textContent = out; $('cikti').scrollTop = 1e6; if (e.k === 'yaz' || E) { if (say < 60) balon(e.t); await bekle(320 / hz); continue; } }
      if (e.k === 'bak' && hz < 2) balon(({ bos: 'Önüm boş', catlak: 'Önümde çatlak!', kaya: 'Önümde kaya!', paket: 'Önümde kutu!' })[e.s] || e.s, 900);
      await S.anim(e); if (my !== kt) return; if (e.row != null) { G.kon = [e.row, e.lane]; if (e.k === 'al') G.al.add(e.row + ',' + e.lane); mini(); } }
    if (my !== kt) return; busy = false; onsat = 0; $('calistir').textContent = 'Çalıştır'; if (g) S.ben().run = 0; ciz(); if (r.ok) return cozuldu(); if (r.py) SES.stop(); hataMesaj(r); if (g && me === G) setTimeout(() => { if (my === kt && !busy && gorev === me) { S.gecitSifir(); G.kon = [0, g.lane ?? 1]; G.al = new Set(); mini(); } }, 1600);
  }
  $('calistir').onclick = calistir;
  async function cozuldu() { const g = G, p = Math.round(deger()); db.para += p; Y.kazanc += p; save(); if (g.cevap) Y.cevap++; else { Y.dogru++; Y.turbo = Math.max(Y.turbo, g.h === 0 ? 7 : 3); } [523, 659, 784].forEach((f, i) => nota(f, .18, 'triangle', .13, i * .1)); mesaj(`<b>${g.cevap ? 'Anladıysan devam!' : sec(['Doğru!', 'Harika kod!', 'Tam isabet!', 'Usta işi!'])}</b>${g.cevap ? 'Bu görevden para gelmedi.' : g.ders ? ['Kod satır satır çalıştı. Şimdi boşluk doldurma.', 'Şimdi hepsini kendin yaz.', 'Konuyu öğrendin. Yarış başlıyor!'][g.ders - 1] : `${p} para kazandın${g.h ? '.' : ', ipucusuz çözdüğün için turbo hız seni bekliyor.'}`}`, 'iyi'); busy = true; await bekle(g.ders ? 1100 : 1500); if (gorev !== g) return; busy = false; gorev = G = null; $('panel').hidden = true; $('balon').hidden = true; S.setHiz(1); S.setPay(0, 0); HAL(E ? 'ev' : 'gecis'); g.bit({ vi: g.vi, lane: g.kon[1] }); }
  function gorevKapat() { kt++; busy = false; if (gorev) { const g = gorev; gorev = G = null; g.bit(null); } $('panel').hidden = true; }

  /* ---------- bitiş ---------- */
  function bitir() {
    const n = siram(); dur(); HAL('bitti'); S.sevin(true); esyaTemizle(); [523, 659, 784, 1047].forEach((f, i) => nota(f, .24, 'triangle', .14, i * .14)); hav(.8); const od = [200, 120, 80, 40][n - 1]; db.para += od; Y.kazanc += od; const y = 1 + (Y.cevap === 0) + (n <= 2); db.y[Y.i] = Math.max(db.y[Y.i] || 0, y); db.kayit = null; save(); gosterge();
    const l = [...Y.riv.map(r => ({ ad: r.q.ad, s: r.son ? 1e6 - r.son / 1e9 : r.s, son: r.son })), { ad: db.ad || 'Sen', ben: 1, s: 0 }]; const o = [...l.filter(x => !x.ben).sort((a, b) => (b.son ? 1 : 0) - (a.son ? 1 : 0) || (a.son && b.son ? a.son - b.son : b.s - a.s))]; o.splice(n - 1, 0, l[3]);
    const tam = [0, 1, 2, 3].every(k => db.y[Y.e.mod * 4 + k]), son = Y.i === ETAP.length - 1; $('yildiz').innerHTML = [0, 1, 2].map(i => YILDIZ(i < y)).join(''); $('bitti-baslik').textContent = n === 1 ? 'Birinci oldun!' : `${n}. sırada bitirdin`; $('bitti-metin').textContent = Y.cevap ? 'Doğru cevaba bakmadan bitirirsen bir yıldız daha kazanırsın.' : n > 2 ? 'İlk ikiye girersen bir yıldız daha kazanırsın.' : `${Y.e.ad} etabı ustaca geçildi.`;
    $('kursu').innerHTML = o.map((x, i) => `<li class="${x.ben ? 'ben' : ''}">${i + 1}. ${esc(x.ad)}<span>${[200, 120, 80, 40][i]} para</span></li>`).join(''); $('bitti-liste').innerHTML = [[Y.dogru, 'çözülen kod'], [Y.ipucu, 'ipucu'], [Y.kazanc, 'kazanılan para']].map(x => `<li><b>${x[0]}</b>${x[1]}</li>`).join('');
    $('sonraki').textContent = tam && Y.i % 4 === 3 ? 'Sertifikamı göster' : son ? 'Bölümlere dön' : `Sıradaki: ${ETAP[Y.i + 1].konu}`; $('sonraki').onclick = () => { $('bitti').close(); if (tam && Y.i % 4 === 3) { const m = Y.e.mod; menuAc(); return belge(m); } if (son) return menuAc(); S.sevin(false); perde(() => etapKur(Y.i + 1)); }; setTimeout(() => { if (durum === 'bitti') $('bitti').showModal(); }, 2400);
  }
  $('tekrar').onclick = () => { $('bitti').close(); S.sevin(false); perde(() => etapKur(Y.i)); }; $('bitti-dukkan').onclick = () => dukkan();
  $('bitti').addEventListener('cancel', e => e.preventDefault());

  /* ---------- menü, dükkân, ayarlar ---------- */
  const acikMi = i => db.acik || i === 0 || db.y[i - 1] || db.y[i];
  function menuCiz() { const t = Object.values(db.y).reduce((a, b) => a + b, 0); $('toplam').textContent = `${db.ad || 'Kızakçı'}: ${Object.keys(db.y).length} / 16 bölüm, ${t} / 48 yıldız, ${db.para} para`; $('duzeyler').innerHTML = MOD.map((m, k) => `<div class="duzey d${k}"><h3>${m.ad}</h3><p>${m.alt}</p>${ETAP.map((e, i) => e.mod !== k ? '' : `<button data-i="${i}" ${acikMi(i) ? '' : 'disabled'} class="${i === db.son ? 'simdi' : ''}">${acikMi(i) ? `<span class="yz">${[0, 1, 2].map(q => YILDIZ(q < (db.y[i] || 0))).join('')}</span>` : ''}${i + 1}. ${e.konu}<small>${acikMi(i) ? e.ad : `${e.ad} (kilitli)`}</small></button>`).join('')}${[0, 1, 2, 3].every(q => db.y[k * 4 + q]) ? `<button data-b="${k}">Sertifikayı aç</button>` : ''}</div>`).join(''); const d = db.kayit && durum === 'menu'; $('devam').hidden = !d; if (d) $('devam').textContent = `Devam et: ${ETAP[db.kayit.i].konu}`; }
  function menuAc() { menuCiz(); $('ogretmen-form').hidden = true; if (!$('menu').open) $('menu').showModal(); }
  function gir(i, ei = 0) { ac && ac.resume(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); gorevKapat(); token++; S.sevin(false); perde(() => { if (E) { S.evCik(); E = null; } $('durak').hidden = true; etapKur(i, ei); }); }
  $('duzeyler').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.b) { return belge(+b.dataset.b); } gir(+b.dataset.i); }; $('devam').onclick = () => gir(db.kayit.i, db.kayit.ei);
  $('menu-ac').onclick = menuAc; $('ogretmen').onclick = () => { $('ogretmen-form').hidden = false; $('ogretmen-not').textContent = ''; $('sifre').focus(); }; $('ogretmen-form').onsubmit = e => { e.preventDefault(); const ok = $('sifre').value.trim() === OGRETMEN_KODU; if (ok) { db.acik = 1; save(); menuCiz(); } $('ogretmen-not').textContent = ok ? 'Bütün bölümler açıldı.' : 'Kod yanlış.'; $('sifre').value = ''; };
  const hx = n => '#' + n.toString(16).padStart(6, '0');
  function dukkan() { const u = (l, t, sah, sc) => l.map((x, i) => { const v = sah.includes(i), r = t === 'k' ? [x.q?.ahsap ?? 0xb8743d, x.q?.koyu ?? 0x7a4826, x.q?.yuk ?? 0x2f6f7d] : x.irk != null ? [S.IRK[x.irk].a, S.IRK[x.irk].b, S.IRK[x.irk].m] : [0xddb882, 0x6d7682, 0xffffff]; return `<div class="urun ${sc === i ? 'secili' : ''}"><div class="renk">${r.map(c => `<i style="background:${hx(c)}"></i>`).join('')}</div><h4>${x.ad}</h4><p>${x.s}</p><button data-${t}="${i}" ${sc === i || !v && db.para < x.f ? 'disabled' : ''}>${sc === i ? 'Kullanılıyor' : v ? 'Kullan' : `${x.f} para`}</button></div>`; }).join(''); $('kese').textContent = `${db.para} para`; $('raflar').innerHTML = `<h3>Kızaklar</h3><div class="raf">${u(KIZAK, 'k', db.kizaklar, db.kizak)}</div><h3>Köpek takımları</h3><div class="raf">${u(KOPEK, 'p', db.kopekler, db.kopek)}</div><h3>Yolluk</h3><div class="raf">${[['mama', 'Köpek maması', 25, 'Enerjiyi 45 artırır.'], ['termos', 'Çay termosu', 20, 'Isıyı 45 artırır.']].map(x => `<div class="urun"><h4>${x[1]} (${db[x[0]]} tane)</h4><p>${x[3]}</p><button data-y="${x[0]}" data-f="${x[2]}" ${db.para < x[2] ? 'disabled' : ''}>${x[2]} para</button></div>`).join('')}</div>`; if (!$('dukkan').open) $('dukkan').showModal(); }
  $('raflar').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.y) { db.para -= +d.f; db[d.y]++; } else { const k = d.k != null, i = +(d.k ?? d.p), l = k ? db.kizaklar : db.kopekler, x = (k ? KIZAK : KOPEK)[i]; if (!l.includes(i)) { db.para -= x.f; l.push(i); } db[k ? 'kizak' : 'kopek'] = i; if (!gorev?.gecit) giy(); } nota(880, .1); nota(1170, .15, 'sine', .1, .1); save(); dukkan(); gosterge(); if (E) durakCiz(); }; $('dukkan-ac').onclick = $('dukkan').ac = () => dukkan();
  const AY = [['efekt', 'Efekt sesi', 'r', 0, 100], ['muzik', 'Müzik', 'r', 0, 100], ['kalite', 'Görüntü kalitesi', [[0, 'Düşük (eski tahta)'], [1, 'Orta'], [2, 'Yüksek']]], ['kar', 'Kar yoğunluğu', 'r', 20, 100], ['zaman', 'Gündüz ve gece', [['oto', 'Kendiliğinden'], ['gunduz', 'Hep gündüz'], ['gece', 'Hep gece']]], ['rakip', 'Rakiplerin hızı', [[.8, 'Sakin'], [1, 'Normal'], [1.12, 'Hızlı']]], ['firtina', 'Kendiliğinden tipi', 'c'], ['oto', 'Otomatik sürüş (yalnızca kod yaz)', 'c'], ['hiz', 'Kod çalışma hızı', [[.5, 'Yavaş'], [1, 'Normal'], [2.2, 'Hızlı']]], ['yazi', 'Kod yazı boyu', 'r', 14, 24], ['haber', 'Rakip mesajları', 'c']];
  $('ayar-liste').innerHTML = AY.map(([k, a, t, x, y]) => `<label>${a}${t === 'r' ? `<input type="range" id="a-${k}" min="${x}" max="${y}" value="${A[k]}">` : t === 'c' ? `<input type="checkbox" id="a-${k}" ${A[k] ? 'checked' : ''}>` : `<select id="a-${k}">${t.map(o => `<option value="${o[0]}" ${o[0] == A[k] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`}</label>`).join('');
  function ayarla(k) { if (!k || k === 'kalite') S.kalite(A.kalite); S.ayar.kar = A.kar / 100; document.documentElement.style.setProperty('--kb', A.yazi + 'px'); if (!k || k === 'yazi') ciz(); }
  $('ayar-liste').oninput = e => { const k = e.target.id.slice(2), v = e.target.type === 'checkbox' ? +e.target.checked : e.target.value; A[k] = k === 'zaman' ? v : +v; save(); ayarla(k); }; ayarla(); $('ayar-ac').onclick = () => $('ayarlar').showModal();
  let sf = 0; $('ilerleme-sil').onclick = e => { if (!sf) { sf = 1; e.target.textContent = 'Emin misin? Tekrar bas'; return setTimeout(() => { sf = 0; e.target.textContent = 'İlerlemeyi sıfırla'; }, 4000); } try { localStorage.removeItem(KEY); localStorage.removeItem('pykizak-v1'); } catch { } location.reload(); };
  ['nasil-ac', 'nasil2', 'ayar-nasil'].forEach(i => { $(i).onclick = () => $('nasil').showModal(); });
  $('tam').onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement); } catch { balon('Tarayıcı burada tam ekrana izin vermedi. Oyunu ayrı sekmede açıp yeniden dene.', 4000); } };

  /* ---------- kamera, klavye, düğmeler ---------- */
  const BK = { yakin: () => S.yakin(.9), uzak: () => S.yakin(1.11), sol: () => S.bak(.12, 0), sag: () => S.bak(-.12, 0), yukari: () => S.bak(0, .08), asagi: () => S.bak(0, -.08), sifir: () => S.sifirBak() }; let bz = 0;
  $('bakis').onpointerdown = e => { const b = e.target.closest('button'); if (!b) return; const f = BK[b.dataset.b]; f(); clearInterval(bz); if (b.dataset.b !== 'sifir') bz = setInterval(f, 70); }; ['pointerup', 'pointercancel', 'blur'].forEach(n => addEventListener(n, () => clearInterval(bz))); $('bakis').onclick = e => { if (e.detail === 0) BK[e.target.closest('button')?.dataset.b]?.(); };
  $('eylem').onclick = e => { const k = e.target.closest('button')?.dataset.e; if (!k || durum !== 'sur') return; e.target.blur(); if (k === 'mama') { db.mama--; Y.en = Math.min(100, Y.en + 45); hav(); balon('Köpekler doydu!', 1200); } if (k === 'termos') { db.termos--; Y.isi = Math.min(100, Y.isi + 45); balon('Sıcacık!', 1200); } if (k === 'ates') atesYak(); if (k === 'firtina') firtina(22, .92); save(); gosterge(); };
  $('dokun').onpointerdown = e => { const d = e.target.closest('button')?.dataset.d; if (d) { e.preventDefault(); d === 'sol' ? seritDeg(-1) : d === 'sag' ? seritDeg(1) : zipla(); } };
  /* tıklayarak sürüş: yana tıkla şerit değiştir, ileriye tıkla hızlan, kızağa tıkla yavaşla */
  S.setTikla((x, y) => {
    if (durum !== 'sur' || !Y || Y.hazir > 0 || acikPencere()) return; const n = S.neresi(x, y), i = document.createElement('i'); i.className = 'tik'; i.style.left = x + 'px'; i.style.top = y + 'px'; B.append(i); setTimeout(() => i.remove(), 450);
    if (n.tip === 'kizak') return gazla(-1); if (n.serit !== Y.l) { Y.l = n.serit; nota([300, 380], .08, 'triangle', .04); } else if (!n.disari) gazla(1);
  });
  addEventListener('keydown', e => { if (durum !== 'sur' || acikPencere() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'a') seritDeg(-1); else if (k === 'arrowright' || k === 'd') seritDeg(1); else if (k === 'arrowup' || k === 'w') { if (!e.repeat) gazla(1); } else if (k === 'arrowdown' || k === 's') { if (!e.repeat) gazla(-1); } else if (k === ' ') zipla(); else return; e.preventDefault(); });

  /* ---------- sertifika ---------- */
  function belge(m) {
    const c = $('belge-tuval'), x = c.getContext('2d'), W = 1400, H = 990, f = (s, w = 700) => { x.font = `${w} ${s}px "Baloo 2","Trebuchet MS",sans-serif`; }, g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04141f'); g.addColorStop(1, '#17606b'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { x.fillStyle = '#ffffff' + (i % 3 ? '66' : 'cc'); x.fillRect((i * 397) % W, (i * 211) % 520, 3, 3); } for (let k = 0; k < 2; k++) for (let i = 0; i < W; i += 6) { const y = 170 + k * 70 + Math.sin(i / 120 + k * 2) * 42, a = x.createLinearGradient(0, y - 150, 0, y); a.addColorStop(0, '#39b8ff00'); a.addColorStop(1, '#3dffa84d'); x.fillStyle = a; x.fillRect(i, y - 150, 4, 150); }
    [['#1d5566', 700, 90], ['#a9cfdc', 800, 50], ['#ffffff', 880, 26]].forEach(([q, y, a], j) => { x.fillStyle = q; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 20) x.lineTo(i, y - Math.abs(Math.sin(i / (150 + j * 60) + j)) * a); x.lineTo(W, H); x.fill(); });
    x.textAlign = 'center'; x.fillStyle = '#fff'; f(44); x.fillText('PyKızak', W / 2, 110); f(80, 800); x.fillText(`Python: ${MOD[m].ad} düzeyi`, W / 2, 285); f(32, 500); x.fillText('Bu belge, düzeyin dört etabını da tamamlayan', W / 2, 370); let s = 92; f(s, 800); const ad = db.ad || 'Kızakçı'; while (x.measureText(ad).width > 1100) f(--s, 800); x.fillStyle = '#f4c542'; x.fillText(ad, W / 2, 490); x.fillStyle = '#fff'; f(32, 500); x.fillText('adlı kızakçıya verilmiştir.', W / 2, 560); f(28, 500); x.fillText(MOD[m].alt, W / 2, 612);
    x.fillStyle = '#12313b'; f(32); x.textAlign = 'left'; x.fillText(new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }), 90, 945); x.textAlign = 'right'; x.fillText(`${[0, 1, 2, 3].reduce((t, k) => t + (db.y[m * 4 + k] || 0), 0)} / 12 yıldız`, W - 90, 945); $('belge-indir').hidden = self !== top; $('belge').showModal();
  }
  $('belge-indir').onclick = () => { const a = document.createElement('a'); a.download = 'pykizak-sertifika.png'; a.href = $('belge-tuval').toDataURL(); a.click(); };

  /* ---------- açılış ---------- */
  $('isim').value = db.ad; S.etap(3, ''); giy(); $('giris-form').onsubmit = e => { e.preventDefault(); db.ad = $('isim').value.trim(); save(); try { ctx().resume(); } catch { } menuAc(); };
  window.claude?.hot?.snapshot(() => Y && durum !== 'bitti' && durum !== 'menu' ? { i: Y.i, ei: Y.ei } : {}); const start = d => { if (d && d.i != null) etapKur(d.i, d.ei); }; window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
  if (location.hash === '#deneme') window.PKT = { S, get Y() { return Y; }, get G() { return G; }, get E() { return E; }, get durum() { return durum; }, etapKur, calistir, kod, degisti, siraCiz, cozuldu };
}
