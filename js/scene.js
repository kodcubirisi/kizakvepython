/* PyKızak – 3B dünya: yol, dağlar, gece-gündüz, tipi, kızaklar, hayvanlar, dağ evi (Three.js r160) */
(function (root) {
  'use strict';
  const T = THREE, CELL = 5, LANE = 2.7, laneX = l => (l - 1) * LANE;
  /* Her etabın manzarası ve köpek ırkı */
  const YER = [
    { ust: 0x3f8fbf, alt: 0xffdcc0, kar: 0xf4f8fa, yol: 0xdde8ee, dag: .55, agac: 'cam', yogun: .35, ev: 'tas', irk: 0, vir: .5, egim: .3 },
    { ust: 0x1f86c4, alt: 0xcdeef7, kar: 0xf2fafc, yol: 0x9bd8e6, dag: .7, agac: 'cam', yogun: .12, buz: 1, ev: 'tas', irk: 1, vir: .5, egim: .1 },
    { ust: 0x4c92b8, alt: 0xe8eee2, kar: 0xf1f6f5, yol: 0xdce7ea, dag: .8, agac: 'cam', yogun: 1, ev: 'ahsap', irk: 2, vir: .8, egim: .6 },
    { ust: 0x2c74b3, alt: 0xdcebf5, kar: 0xf6faff, yol: 0xdde9f2, dag: 1.35, agac: 'cam', yogun: .45, ev: 'ahsap', irk: 3, vir: 1, egim: 1 },
    { ust: 0x3b7fa6, alt: 0xf6d7c3, kar: 0xeff6f8, yol: 0xd5e4ea, dag: 1.3, agac: 'cam', yogun: .5, ev: 'kirmizi', irk: 4, vir: 1.1, egim: .7 },
    { ust: 0x4a6f9d, alt: 0xf3c9d0, kar: 0xeaf1f8, yol: 0xd3dfeb, dag: .5, agac: 'cam', yogun: 1.1, ev: 'kirmizi', irk: 5, vir: .8, egim: .5 },
    { ust: 0x1e6fc0, alt: 0xcfe7f7, kar: 0xf8fbff, yol: 0xdfeaf4, dag: 1.75, agac: 'cam', yogun: .6, ev: 'ahsap', irk: 6, vir: 1.2, egim: 1.2 },
    { ust: 0x566f86, alt: 0xe9c7a8, kar: 0xe4eaee, yol: 0xc4ced5, dag: .9, agac: 'yok', yogun: .5, ev: 'tas', irk: 7, vir: 1, egim: .9, yanar: 1 },
    { ust: 0x2f7fb5, alt: 0xf4dfc8, kar: 0xf0f6fa, yol: 0xd8e5ec, dag: 1.2, agac: 'cam', yogun: .9, ev: 'ahsap', irk: 8, vir: 1.2, egim: .9 },
    { ust: 0x3a86a8, alt: 0xe3ecd9, kar: 0xf0f6f6, yol: 0x9ccbd8, dag: 1.1, agac: 'hus', yogun: .9, buz: 1, ev: 'ahsap', irk: 9, vir: 1.5, egim: .4 },
    { ust: 0x2769ad, alt: 0xd3e6f4, kar: 0xf4f9fd, yol: 0x7fc4e0, dag: .9, agac: 'hus', yogun: .5, buz: 1, ev: 'yurt', irk: 10, vir: 1, egim: .3 },
    { ust: 0x2f8fb8, alt: 0xe2f4f6, kar: 0xf2fbfd, yol: 0xcde7ef, dag: 1.2, agac: 'yok', yogun: .5, ev: 'kirmizi', irk: 11, vir: 1.4, egim: 1.1, buzdagi: 1 },
    { ust: 0x35618f, alt: 0xf0bfae, kar: 0xe9f1f8, yol: 0xcfdeea, dag: 1.4, agac: 'yok', yogun: .4, ev: 'istasyon', irk: 12, vir: 1.4, egim: 1 },
    { ust: 0x174f9c, alt: 0xc7def2, kar: 0xfafcff, yol: 0xdce7f1, dag: 2.3, agac: 'yok', yogun: .7, ev: 'tas', irk: 13, vir: 1.7, egim: 1.6, bayrak: 1 },
    { ust: 0x2a7da8, alt: 0xd9f1f4, kar: 0xeffafc, yol: 0x8fd0e0, dag: .6, agac: 'yok', yogun: .6, buz: 1, ev: 'iglo', irk: 14, vir: 1.5, egim: .5, buzdagi: 1 },
    { ust: 0x274f86, alt: 0xf7c59f, kar: 0xeef5fb, yol: 0xcfe0ec, dag: 1, agac: 'yok', yogun: .5, ev: 'istasyon', irk: 15, vir: 1.8, egim: 1.3, buzdagi: 1 },
  ];
  /* a gövde, b göğüs ve pati, m maske, k kulak (1 dik, 0 sarkık), s boy */
  const IRK = [
    { ad: 'Kangal', a: 0xddb882, b: 0xf3e2c4, m: 0x33271f, k: 0, s: 1.08 }, { ad: 'Akbaş', a: 0xf7f3ea, b: 0xffffff, m: 0xf0e6d6, k: 0, s: 1.05 },
    { ad: 'Kars çoban köpeği', a: 0x3e3630, b: 0xe8ddd0, m: 0x2a231f, k: 0, s: 1.06 }, { ad: 'Aksaray malaklısı', a: 0xc99d66, b: 0xefd9b4, m: 0x2b201a, k: 0, s: 1.15 },
    { ad: 'Norveç elkhound', a: 0x86898d, b: 0xd9dbdc, m: 0x3c3f44, k: 1, s: .92 }, { ad: 'Fin laphundu', a: 0x2d2a2c, b: 0xc98b52, m: 0x2d2a2c, k: 1, s: .92 },
    { ad: 'Bernese', a: 0x26242a, b: 0xffffff, m: 0xb0622f, k: 0, s: 1.08 }, { ad: 'İzlanda çoban köpeği', a: 0xc9854a, b: 0xfff3e2, m: 0xb06f38, k: 1, s: .9 },
    { ad: 'Alaska haskisi', a: 0x5b6068, b: 0xf2f2ee, m: 0xf2f2ee, k: 1, s: 1 }, { ad: 'Malamut', a: 0x4a4d55, b: 0xf5f3ee, m: 0xf5f3ee, k: 1, s: 1.12 },
    { ad: 'Sibirya kurdu', a: 0x6d7682, b: 0xffffff, m: 0xffffff, k: 1, s: 1 }, { ad: 'Grönland köpeği', a: 0xe9dcc6, b: 0xffffff, m: 0x8f7a62, k: 1, s: 1.04 },
    { ad: 'Samoyed', a: 0xffffff, b: 0xfaf6ee, m: 0xffffff, k: 1, s: 1.02 }, { ad: 'Tibet mastifi', a: 0x241f1e, b: 0xb5743a, m: 0x241f1e, k: 0, s: 1.18 },
    { ad: 'Kanada Eskimo köpeği', a: 0xf0ede6, b: 0xffffff, m: 0x4c4a4b, k: 1, s: 1.08 }, { ad: 'Kızıl haski', a: 0xb5653a, b: 0xffffff, m: 0xffffff, k: 1, s: 1.02 },
  ];
  const ADLI = { Boncuk: 0, 'Karabaş': 2, Duman: 4, Pamuk: 12 };
  const KURT = { a: 0x5a5f64, b: 0x9a9c9b, m: 0x43474b, k: 1, s: 1.12 };

  /* ufka doğru kıvrılan yol: bütün gölgelendiricilere eklenir */
  const BND = { value: new T.Vector2(0, -.0004) };
  const EG = 'float bq=max(0.,-mvPosition.z-9.);mvPosition.xy+=bnd*bq*bq;';
  T.Material.prototype.onBeforeCompile = function (sh) {
    if (this.isMeshDepthMaterial || this.isMeshDistanceMaterial || this.userData.duz) return;
    sh.uniforms.bnd = BND; sh.vertexShader = 'uniform vec2 bnd;\n' + sh.vertexShader
      .replace('#include <project_vertex>', `#include <project_vertex>\n${EG}gl_Position=projectionMatrix*mvPosition;`)
      .replace('gl_Position = projectionMatrix * mvPosition;', `${EG}gl_Position = projectionMatrix * mvPosition;`);
  };
  T.Material.prototype.customProgramCacheKey = function () { return this.isMeshDepthMaterial ? 'g' : this.userData.duz ? 'd' : 'b'; };

  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  function gur(x, y) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b; }
  function sirt(x, y) { let f = 0, a = .5, w = 1; for (let i = 0; i < 5; i++) { let n = 1 - Math.abs(gur(x, y) * 2 - 1); n *= n * w; w = Math.min(1, n * 1.8); f += n * a; a *= .5; x = x * 2.03 + 7; y = y * 2.03 + 3; } return f; }
  /* parçaları köşe renkleriyle tek geometride birleştirir */
  function birles(list) {
    const P = [], N = [], C = [], c = new T.Color();
    list.forEach(([g, col]) => { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); c.set(col); for (let i = 0; i < q.attributes.position.count; i++) C.push(c.r, c.g, c.b); });
    const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(P, 3)); r.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); r.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return r;
  }

  function create(canvas) {
    const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.18;
    const S = new T.Scene(), cam = new T.PerspectiveCamera(52, 1, .1, 900); S.fog = new T.Fog(0xffffff, 40, 260);
    const hemi = new T.HemisphereLight(0xffffff, 0x88aabb, 1.5), sun = new T.DirectionalLight(0xffffff, 3);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 26, bottom: -16, far: 90 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
    S.add(hemi, sun, sun.target);
    const mats = {}, M = (c, o) => mats[c + JSON.stringify(o || 0)] ||= new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .88 }, o));
    const F = (c, o) => M(c, Object.assign({ flatShading: true }, o));
    const mesh = (g, m, x = 0, y = 0, z = 0, sh = 1) => { const o = new T.Mesh(g, typeof m === 'number' ? M(m) : m); o.position.set(x, y, z); o.castShadow = !!sh; o.receiveShadow = true; return o; };
    const box = (w, h, d, m, x, y, z, sh) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, sh);
    const cyl = (a, b, h, m, x, y, z, n = 12) => mesh(new T.CylinderGeometry(a, b, h, n), m, x, y, z);
    const BALL = new T.SphereGeometry(1, 16, 12), KABA = new T.IcosahedronGeometry(1, 1);
    const ball = (sx, sy, sz, m, x, y, z) => { const o = mesh(BALL, m, x, y, z); o.scale.set(sx, sy, sz); return o; };

    /* ---------- gökyüzü ---------- */
    const skyM = new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, n: { value: 0 }, t: { value: 0 }, s: { value: new T.Vector3(0, .3, -1) }, sc: { value: new T.Color() }, w: { value: 0 } },
      vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform vec3 a,b,s,sc;uniform float n,t,w;
        float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
        float g(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float fb(vec2 q){return g(q)*.5+g(q*2.1+3.)*.27+g(q*4.3+9.)*.15+g(q*9.+1.)*.08;}
        void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7,0.,1.);vec3 c=mix(b,a,pow(y,.6));
        float q=max(0.,dot(d,normalize(s)));c+=sc*(pow(q,900.)*2.5+pow(q,24.)*.22+pow(q,5.)*.12)*(1.-w);
        if(d.y>.02){vec2 u=d.xz/(d.y+.18)*1.3+vec2(t*.008,0.);float k=smoothstep(.5,.85,fb(u))*smoothstep(.02,.2,d.y);c=mix(c,mix(b,vec3(1.),.45)*(1.-n*.75),k*.6);}
        if(n>.02){vec2 e=floor(d.xy*190.);c+=step(.9968,h(e+floor(d.z*3.)))*smoothstep(.03,.3,d.y)*n*(.6+.4*sin(t*2.+h(e)*40.))*(1.-w);
          float v=atan(d.x,-d.z);for(int i=0;i<3;i++){float f=float(i);float l=.2+f*.12+.06*sin(v*2.6+t*.16+f*2.)+.03*sin(v*7.-t*.28+f);
          float r=d.y-l;float z=smoothstep(0.,.02,r)*exp(-r*8.);z*=.5+.5*sin(v*36.+t*.6+f*4.+sin(v*8.));
          c+=mix(vec3(.1,1.,.55),vec3(.45,.3,1.),clamp(r*4.,0.,1.))*z*.6*n*(1.-w);}}
        c=mix(c,b,w*.85);gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }` });
    const sky = new T.Mesh(new T.SphereGeometry(600, 32, 20), skyM); sky.renderOrder = -1; S.add(sky);

    /* ---------- kar ---------- */
    const FN = 4200, fp = new Float32Array(FN * 3), fr = new Float32Array(FN); for (let i = 0; i < FN; i++) { fp.set([Math.random() * 50, Math.random() * 24, Math.random() * 60], i * 3); fr[i] = Math.random(); }
    const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); fg.setAttribute('r', new T.BufferAttribute(fr, 1));
    const karM = new T.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { o: { value: new T.Vector3() }, c: { value: new T.Vector3() }, k: { value: 1 }, px: { value: 600 }, l: { value: 1 } },
      vertexShader: `attribute float r;uniform vec3 o,c;uniform float px;varying float a;void main(){vec3 B=vec3(50.,24.,60.);vec3 q=mod(position+o*(.7+r*.6)-c,B)-vec3(25.,3.,48.)+c;
        vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp((.05+r*.09)*px/d,1.,16.);a=smoothstep(.6,3.,d)*(1.-smoothstep(35.,50.,d));}`,
      fragmentShader: 'varying float a;uniform float k,l;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(l),smoothstep(.5,.15,d)*a*k);}' });
    const kar = new T.Points(fg, karM); kar.frustumCulled = false; S.add(kar); const karO = new T.Vector3();

    function sprite(txt, o = {}) {
      const c = document.createElement('canvas'), x = c.getContext('2d'), f = '700 44px "Baloo 2",system-ui,sans-serif'; x.font = f; const w = Math.ceil(x.measureText(txt).width) + 40; c.width = w; c.height = 64;
      x.font = f; if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(0, 2, w, 60, 26); x.fill(); } x.fillStyle = o.fg || '#14333d'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, 35);
      const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: !o.top, transparent: true, fog: false, toneMapped: false })), h = o.h || .5; s.scale.set(h * w / 64, h, 1); return s;
    }
    function sil(g) { g.traverse(o => { if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } else if (o.geometry && o.geometry !== BALL && o.geometry !== KABA && !o.userData.ort) o.geometry.dispose(); }); g.parent?.remove(g); }

    /* ---------- köpek ---------- */
    const BAC = new T.CylinderGeometry(.075, .055, .5, 8); BAC.translate(0, -.22, 0); const KUL = new T.ConeGeometry(.085, .21, 6);
    function dog(q, ad) {
      const g = new T.Group(), body = new T.Group(); g.add(body);
      body.add(ball(.25, .27, .5, q.a, 0, .7, .06), ball(.28, .32, .3, q.a, 0, .74, -.3), ball(.24, .25, .24, q.a, 0, .69, .4), ball(.21, .25, .2, q.b, 0, .64, -.44), ball(.2, .12, .42, q.b, 0, .54, .02), ball(.16, .2, .18, q.a, 0, .92, -.46));
      const head = new T.Group(); head.position.set(0, 1.06, -.58);
      head.add(ball(.2, .19, .21, q.a, 0, 0, 0), ball(.14, .11, .12, q.m, 0, -.03, -.13), ball(.085, .075, .17, q.m, 0, -.06, -.25), ball(.04, .032, .035, 0x111316, 0, -.02, -.42), ball(.1, .07, .08, q.b, 0, -.12, -.12));
      [-1, 1].forEach(s => {
        const e = mesh(KUL, q.a === 0xffffff ? 0xf4eee6 : q.k ? q.a : q.m, .12 * s, .2, .03); e.userData.ort = 1; if (!q.k) { e.rotation.z = -s * 2.35; e.position.set(.2 * s, .06, .02); e.scale.set(1.25, 1.1, .7); } head.add(e);
        head.add(ball(.032, .036, .022, 0x15181b, .085 * s, .045, -.185), ball(.01, .011, .008, 0xffffff, .078 * s, .058, -.206));
      });
      const dil = box(.055, .014, .11, 0xe4637a, 0, -.135, -.33); head.add(dil); body.add(head);
      const tail = new T.Group(); tail.position.set(0, .86, .56); [[0, .05, .05, .1], [0, .17, .09, .115], [0, .29, .05, .115], [0, .35, -.07, .1], [0, .32, -.17, .07]].forEach((p, i) => tail.add(ball(p[3], p[3], p[3], i > 2 ? q.b : q.a, p[0], p[1], p[2]))); body.add(tail);
      const kos = new T.Group(); kos.add(mesh(new T.TorusGeometry(.3, .032, 6, 18), 0xd9322b, 0, .74, -.18), box(.05, .025, .62, 0xd9322b, 0, .985, .1)); body.add(kos);
      const legs = [[-.14, -.3], [.14, -.3], [-.14, .4], [.14, .4]].map(([x, z]) => { const l = mesh(BAC, q.a, x, .5, z); l.userData.ort = 1; l.add(ball(.07, .05, .1, q.b, 0, -.46, -.03)); g.add(l); return l; });
      g.scale.setScalar(q.s); const u = { body, head, tail, legs, kos, ph: Math.random() * 6, hop: 0, ad, x: 0, z: 0, s: q.s };
      if (ad) { const t = sprite(ad, { bg: '#fff', h: .36 }); g.add(t); u.tag = t; }
      return Object.assign(g, { ud: u });
    }
    function dogPoz(d, r, lie, hiz, sev, y0, yor = 0) {
      if (d.ud.hasta) { yor = 1; hiz *= .8; }
      const u = d.ud, f = tnow * 16 * hiz + u.ph;
      d.position.y = y0 + u.hop + (sev ? Math.abs(Math.sin(tnow * 7 + u.ph)) * .2 : 0) - lie * .36 * u.s;
      u.body.position.y = r * Math.abs(Math.sin(f)) * .09 + (r ? 0 : Math.sin(tnow * 3 + u.ph) * .012); u.body.rotation.x = r * Math.sin(f) * .08;
      u.legs.forEach((l, i) => { l.rotation.x = lie ? (i < 2 ? -1.4 : 1.4) * lie : r * Math.sin(f + (i % 2 ? .5 : 0) + (i > 1 ? 2.4 : 0)) * .95; });
      u.tail.rotation.z = Math.sin(tnow * (sev ? 18 : 7) + u.ph) * (lie ? .06 : .3); u.head.rotation.x = lie * .25 + yor * (.5 + Math.sin(f * .5) * .08); u.head.position.y = 1.06 - yor * .2; u.tail.rotation.x = yor * 1.1; if (u.im) u.im.position.y = 1.85 + Math.sin(tnow * 3) * .06;
    }

    /* ---------- insan ---------- */
    function insan(q) {
      const h = new T.Group(), fur = 0xf4e9d8, legs = [], arms = [];
      [-1, 1].forEach(s => { const b = new T.Group(); b.position.set(.15 * s, .68, 0); b.add(cyl(.12, .1, .34, 0x22454f, 0, -.15, 0)); const d = new T.Group(); d.position.y = -.32; d.add(cyl(.1, .1, .3, 0x22454f, 0, -.13, 0), box(.2, .16, .34, 0x5a3a26, 0, -.29, -.05)); b.add(d); b.diz = d; h.add(b); legs.push(b); });
      h.add(cyl(.23, .33, .74, q.renk, 0, .98, 0, 16), mesh(new T.TorusGeometry(.31, .06, 8, 18).rotateX(Math.PI / 2), fur, 0, .64, 0), box(.045, .6, .02, 0xf4e9d8, 0, .98, -.3));
      const hd = new T.Group(); hd.position.y = 1.6; h.add(hd);
      hd.add(ball(.27, .28, .27, q.renk, 0, .03, .05), ball(.2, .21, .18, q.ten || 0xf0c29b, 0, 0, -.12), mesh(new T.TorusGeometry(.21, .065, 8, 18), fur, 0, 0, -.13), ball(.03, .03, .03, 0xd98f73, 0, -.02, -.3));
      [-1, 1].forEach(s => hd.add(ball(.024, .03, .02, 0x1b1b1b, .07 * s, .04, -.285))); const goz = new T.Group(); goz.add(box(.33, .1, .07, 0x15323b, 0, .05, -.28), box(.27, .06, .03, 0x7fd3df, 0, .05, -.32)); hd.add(goz);
      h.add(mesh(new T.TorusGeometry(.2, .07, 8, 14).rotateX(Math.PI / 2), q.atki, 0, 1.36, 0)); const at = box(.16, .05, .6, q.atki, .12, 1.34, .42); h.add(at);
      [-1, 1].forEach(s => { const a = new T.Group(); a.position.set(.27 * s, 1.24, 0); a.add(cyl(.085, .075, .5, q.renk, 0, -.24, 0), ball(.095, .1, .095, 0x2b2320, 0, -.52, 0)); a.rotation.set(.75, 0, .12 * s); h.add(a); arms.push(a); });
      return Object.assign(h, { hd, goz, at, arms, legs });
    }
    function otur(h) { h.legs.forEach(b => { b.rotation.x = 1.45; b.diz.rotation.x = -1.4; }); h.goz.visible = false; h.at.visible = false; h.arms[0].rotation.set(.5, 0, -.1); h.arms[1].rotation.set(1.25, 0, -.25); }
    function kupa(c) { const g = new T.Group(); g.add(cyl(.075, .065, .15, c || 0xffffff, 0, 0, 0, 14), cyl(.066, .066, .01, 0x5a3116, 0, .074, 0, 14)); const k = mesh(new T.TorusGeometry(.045, .012, 6, 12), c || 0xffffff, .085, 0, 0); g.add(k); return g; }

    /* ---------- kızak takımı ---------- */
    const IP = new T.LineBasicMaterial({ color: 0x3a2a20 });
    function Takim(o) {
      const team = new T.Group(), sled = new T.Group(), load = new T.Group(); S.add(team, sled);
      const wood = o.ahsap || 0xb8743d, dark = o.koyu || 0x7a4826, cv = new T.CatmullRomCurve3([[0, .64, -1.3], [0, .3, -1.25], [0, .07, -.88], [0, .05, 0], [0, .05, 1.55]].map(p => new T.Vector3(...p))), tube = new T.TubeGeometry(cv, 24, .05, 8);
      const govde = new T.Group(); sled.add(govde, load);
      [-.42, .42].forEach(x => { govde.add(mesh(tube, dark, x, 0, 0)); [-.7, 0, .7].forEach(z => govde.add(box(.06, .36, .06, wood, x, .22, z))); const h = box(.06, 1.05, .06, wood, x, .85, 1.02); h.rotation.x = .28; govde.add(h, box(.05, .05, 1.75, wood, x, .62, .05)); });
      for (let i = 0; i < 5; i++) govde.add(box(.17, .05, 1.75, wood, -.38 + i * .19, .42, .02)); const bar = cyl(.045, .045, 1, dark, 0, 1.36, 1.17); bar.rotation.z = Math.PI / 2; govde.add(bar, box(.72, .3, .62, o.yuk || 0x2f6f7d, 0, .6, .42), box(.74, .05, .1, 0xf4e9d8, 0, .75, .42));
      const fen = ball(.09, .12, .09, M(0xffd98a, { emissive: 0xffb84a, emissiveIntensity: 1.5 }), .5, 1.05, -.2); govde.add(fen, cyl(.02, .02, .55, dark, .5, .75, -.2));
      const hero = insan(o); hero.position.set(0, .1, 1.42); sled.add(hero);
      const rope = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(60), 3)), IP); rope.frustumCulled = false; S.add(rope); let ad = null; if (o.ad) { ad = sprite(o.ad, { bg: o.css, fg: '#fff', h: .5 }); ad.position.set(0, 2.55, 1.4); sled.add(ad); }
      const t = { x: 0, z: 0, sx: 0, yaw: 0, run: 0, lie: 0, shake: 0, jy: 0, bumps: [], sev: 0, dogs: [], hero, load, sled, team, ad, o,
        kopek(list) { t.dogs.forEach(sil); t.dogs = list.map((q, i) => { const d = dog(q.q, q.ad); d.ud.x = i % 2 ? .52 : -.52; d.ud.z = i < 2 ? .5 : 2; d.position.set(d.ud.x, 0, d.ud.z); if (d.ud.tag) d.ud.tag.position.set((i % 2 ? .42 : -.42), i < 2 ? 2 : 1.5, -.3); team.add(d); return d; }); },
        sil() { sil(team); sil(sled); rope.geometry.dispose(); S.remove(rope); },
        gor(v) { team.visible = sled.visible = rope.visible = v; },
        bump(z) { let y = t.jy; for (const b of t.bumps) { const d = (z - b) / 1.7; y = Math.max(y, (1 - d * d) * 1.25); } return y; },
        guncel(dt, hiz) {
          t.sx += (t.x - t.sx) * Math.min(1, dt * 7 * hiz); team.position.set(t.x + t.shake, 0, t.z); team.rotation.y = t.yaw;
          t.dogs.forEach(d => dogPoz(d, t.run, t.lie, Math.max(1, hiz * .8) * (t.run > 1 ? 1.4 : 1), t.sev, t.bump(t.z + d.ud.z), t.yor || 0));
          const sz = t.z + 4.35, sy = t.bump(sz); sled.position.set(t.sx, sy, sz); sled.rotation.set(Math.max(-.25, Math.min(.25, (t.bump(sz + .4) - t.bump(sz - .4)) * -.3)) + (t.run ? Math.sin(tnow * 13) * .008 : 0), Math.atan2(t.sx - t.x, 4) * .8, (t.x - t.sx) * -.05);
          hero.position.y = .1 + (t.sev ? Math.abs(Math.sin(tnow * 6)) * .16 : 0); hero.at.rotation.set(Math.sin(tnow * 9) * .12 - (t.run ? -.05 : .7), Math.sin(tnow * 7) * .2, 0); if (t.sev) { hero.hd.rotation.y = Math.sin(tnow * 3) * .4; hero.arms.forEach((a, i) => { a.rotation.x = 2.7 + Math.sin(tnow * 10 + i) * .3; }); } else hero.arms.forEach(a => { a.rotation.x = .75; });
          const p = rope.geometry.attributes.position, c = Math.cos(t.yaw), s = Math.sin(t.yaw); let i = 0; const seg = (a, b) => { p.setXYZ(i++, ...a); p.setXYZ(i++, ...b); }, wp = (x, z, y) => [team.position.x + x * c + z * s, y + t.bump(t.z + z), t.z - x * s + z * c], m2 = wp(0, 2.75, .5), m1 = wp(0, 1.2, .55);
          if (t.dogs.length) { seg([t.sx, .5 + sy, sz - 1.2], m2); if (t.dogs.length > 2) seg(m2, m1); t.dogs.forEach((d, j) => seg(wp(d.ud.x, d.ud.z + .35, .9 - t.lie * .35), t.dogs.length > 2 && j < 2 ? m1 : m2)); } rope.geometry.setDrawRange(0, i); p.needsUpdate = true;
        } };
      return t;
    }
    let ben = Takim({ renk: 0xd9322b, atki: 0xf4c542 }), rakip = [];

    /* ---------- doğa: örneklenmiş nesneler ---------- */
    const VC = new T.MeshStandardMaterial({ vertexColors: true, roughness: .92, flatShading: true });
    const SPAN = 250, doga = []; let cfg = YER[0];
    const camGeo = (() => { const l = [[new T.CylinderGeometry(.13, .2, 1.1, 7).translate(0, .5, 0), 0x5f4030]]; for (let i = 0; i < 5; i++) { const r = 1.45 - i * .26, y = 1.35 + i * .72, g = new T.ConeGeometry(r, 1.25, 9), p = g.attributes.position; for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) p.setY(k, p.getY(k) - .16 * (k % 2)); l.push([g.translate(0, y, 0), [0x1f5c4b, 0x24694f, 0x2a7355][i % 3]], [new T.ConeGeometry(r * .8, .8, 9).translate(.03, y + .27, -.02), 0xf6fafc]); } return birles(l); })();
    const husGeo = (() => { const l = [[new T.CylinderGeometry(.07, .15, 4.6, 7).translate(0, 2.3, 0), 0xe9e4da]]; for (let i = 0; i < 5; i++) l.push([new T.BoxGeometry(.2, .05, .2).translate(0, .6 + i * .8, 0), 0x3b3532]); for (let i = 0; i < 9; i++) { const g = new T.CylinderGeometry(.018, .045, 1.5, 5).translate(0, .75, 0).rotateZ(.7 + (i % 3) * .15).rotateY(i * 2.4).translate(0, 1.9 + i * .28, 0); l.push([g, 0xcfc6b8]); const s = new T.IcosahedronGeometry(.28, 0).scale(1.2, .5, 1).translate(-1.05, 1.05, 0).rotateY(i * 2.4).translate(0, 1.9 + i * .28, 0); l.push([s, 0xf4f8fb]); } return birles(l); })();
    const kayaGeo = birles([[new T.DodecahedronGeometry(1, 0).scale(1.2, .9, 1), 0x66727a], [new T.DodecahedronGeometry(.6, 0).translate(1, -.2, .5), 0x7a878e], [new T.IcosahedronGeometry(.72, 1).scale(1.15, .42, 1).translate(0, .72, 0), 0xf6fafc]]);
    const buzGeo = birles([[new T.DodecahedronGeometry(1, 0).scale(1, 1.7, .9), 0x9fdcec], [new T.DodecahedronGeometry(.7, 0).translate(.9, -.3, .3), 0xc4ecf5], [new T.IcosahedronGeometry(.6, 0).scale(1, .5, 1).translate(0, 1.5, 0), 0xffffff]]);
    const yigin = birles([[new T.IcosahedronGeometry(1, 2), 0xffffff]]);
    const D = new T.Object3D();
    function orm(geo, n, yer, mat, golge) { const m = new T.InstancedMesh(geo, mat || VC, n); m.castShadow = golge !== 0; m.receiveShadow = true; m.frustumCulled = false; S.add(m); const it = { m, yer, a: [] }; for (let i = 0; i < n; i++) it.a.push({ z0: -SPAN * (i / n) + 25, i }); doga.push(it); return it; }
    function yaz(it, o) { const p = it.yer(o.i, o.z0); D.position.set(p.x, p.y || 0, o.z0); D.rotation.set(0, p.r || 0, p.e || 0); D.scale.set(p.sx || p.s, p.sy || p.s, p.sz || p.s); if (p.yok) D.scale.setScalar(0); D.updateMatrix(); it.m.setMatrixAt(o.i, D.matrix); it.m.instanceMatrix.needsUpdate = true; }
    const rs = (i, z, k) => hash(i * 1.7 + k * 9.1, Math.round(z) * .37 + k);
    const BANK = LANE * 2.5 + 1.2, yan = i => i % 2 ? 1 : -1;
    const agacYer = tip => (i, z) => { const a = rs(i, z, 1), far = i % 3 === 0, x = yan(i) * (far ? 24 + a * 38 : BANK + 3 + a * 15); return { x, s: (.8 + rs(i, z, 2) * .9) * (far ? 1.35 : 1), r: a * 6, yok: cfg.agac !== tip || rs(i, z, 3) > cfg.yogun, y: -.1 }; };
    orm(camGeo, 210, agacYer('cam')); orm(husGeo, 120, agacYer('hus'));
    orm(kayaGeo, 44, (i, z) => ({ x: yan(i) * (BANK + 4 + rs(i, z, 1) * 32), s: .7 + rs(i, z, 2) * 2.2 * (cfg.agac === 'yok' ? 1.3 : .8), r: i, y: 0, yok: cfg.buzdagi || rs(i, z, 3) > (cfg.agac === 'yok' ? .95 : .4) }));
    orm(buzGeo, 40, (i, z) => ({ x: yan(i) * (BANK + 6 + rs(i, z, 1) * 44), s: 1 + rs(i, z, 2) * 4, r: i, e: rs(i, z, 4) * .3 - .15, yok: !cfg.buzdagi }));
    const bankM = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }); orm(yigin, 150, (i, z) => ({ x: yan(i) * (BANK + rs(i, z, 1) * .7), sx: 1.5, sy: .55 + rs(i, z, 2) * .45, sz: 2.6, y: -.2, s: 1 }), bankM, 0);
    orm(yigin, 70, (i, z) => ({ x: yan(i) * (BANK + 8 + rs(i, z, 1) * 45), sx: 7 + rs(i, z, 2) * 9, sy: 1 + rs(i, z, 4) * 2.4 * Math.min(1.4, cfg.dag), sz: 6 + rs(i, z, 5) * 8, y: -.7, s: 1, yok: cfg.buz && i % 2 }), bankM, 0);
    const cM = F(0xc62f29); const direk = birles([[new T.CylinderGeometry(.05, .05, 1.3, 6).translate(0, .6, 0), 0xd9322b], [new T.CylinderGeometry(.055, .055, .3, 6).translate(0, 1.1, 0), 0xffffff]]); orm(direk, 26, (i) => ({ x: yan(i) * (BANK - 1.1), s: 1 }));
    function dogaKur(z) { doga.forEach(it => { it.a.forEach(o => { while (o.z0 > z + 25) o.z0 -= SPAN; while (o.z0 < z + 25 - SPAN) o.z0 += SPAN; yaz(it, o); }); }); }
    function dogaGun(z) { for (const it of doga) for (const o of it.a) if (o.z0 > z + 28) { o.z0 -= SPAN; yaz(it, o); } }

    /* yer ve yol */
    function kumas(buz) {
      const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512); let q = 5; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
      if (buz) { for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${.4 + r() * .6})`; x.lineWidth = 1 + r() * 3; x.beginPath(); let a = r() * 512, b = r() * 512; x.moveTo(a, b); for (let k = 0; k < 6; k++) { a += r() * 120 - 60; b += r() * 120 - 60; x.lineTo(a, b); } x.stroke(); } x.globalCompositeOperation = 'destination-over'; x.globalCompositeOperation = 'multiply'; for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(90,170,200,${r() * .12})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 40 + r() * 90, 20 + r() * 50, r() * 3, 0, 7); x.fill(); } }
      else { for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(110,150,175,${r() * .13})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 4, 1 + r() * 9); } for (let l = 0; l < 5; l++) for (const d of [-14, 14]) { const X = 512 * (l + .5) / 5 + d; x.fillStyle = 'rgba(120,155,178,.3)'; x.fillRect(X - 2.5, 0, 5, 512); x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(X + 3, 0, 2, 512); } for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(100,140,165,.22)'; x.beginPath(); x.ellipse(512 * ((i % 5) + .5) / 5 + r() * 30 - 15, r() * 512, 3, 4.500, 0, 0, 7); x.fill(); } }
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
    }
    const kum = [kumas(0), kumas(1)], yolM = new T.MeshStandardMaterial({ roughness: .9 }), yerM = new T.MeshStandardMaterial({ roughness: 1 });
    const yol = mesh(new T.PlaneGeometry(BANK * 2, 260, 1, 90).rotateX(-Math.PI / 2), yolM, 0, .012, 0, 0), yer = mesh(new T.PlaneGeometry(420, 340, 30, 70).rotateX(-Math.PI / 2), yerM, 0, -.05, 0, 0); S.add(yol, yer);

    /* sıradağlar */
    const dagM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }); dagM.userData.duz = 1; let dag = null;
    function dagKur(c, sd) {
      if (dag) { dag.geometry.dispose(); S.remove(dag); } const A = 200, B = 24, H = [], X = [], Z = [], P = [], C = [], col = new T.Color(), kaya = new T.Color(cfg.buzdagi ? 0x6fa9bf : cfg.yanar ? 0x3a3638 : 0x4f606c), kaya2 = new T.Color(cfg.buzdagi ? 0x9fd0de : cfg.yanar ? 0x544c4a : 0x6f7f88), ak = new T.Color(0xffffff), lav = new T.Color(0xff5a1c);
      for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) {
        const a = ((i % A) + (hash(i % A, j) - .5) * .7) / A * Math.PI * 2, r = 110 + (j + (hash(j, i % A) - .5) * .6) / B * 260, x = Math.sin(a) * r, z = -Math.cos(a) * r, u = ss0(.12, .72, j / B);
        let y = -9 + Math.min(1, j / 3) * 6 + u * (Math.pow(sirt(x * .0085 + sd * 13, z * .0085 + sd * 7), 1.25) * 108 * Math.pow(c.dag, .6) + gur(x * .05, z * .05) * 9 - 14);
        if (c.yanar) { const d = Math.hypot(x - 75, z + 235); y = Math.max(y, d < 16 ? 64 + d * .7 : 88 - d * .82 + gur(x * .1, z * .1) * 6); } X.push(x); Z.push(z); H.push(y);
      }
      const yuz = (a, b, d) => { const ux = X[b] - X[a], uy = H[b] - H[a], uz = Z[b] - Z[a], vx = X[d] - X[a], vy = H[d] - H[a], vz = Z[d] - Z[a], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, ey = Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1), my = (H[a] + H[b] + H[d]) / 3, h = hash(a * .37, d * .11), kar = ey + (h - .5) * .24 + (my > 34 ? .1 : 0) > .7; col.copy(kar ? ak : h > .5 ? kaya : kaya2); if (kar) col.multiplyScalar(.9 + h * .1); if (c.yanar && Math.hypot(X[a] - 75, Z[a] + 235) < 22) col.copy(lav); [a, b, d].forEach(k => { P.push(X[k], H[k], Z[k]); C.push(col.r, col.g, col.b); }); };
      for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const k = j * (A + 1) + i; if ((i + j) % 2) { yuz(k, k + 1, k + A + 1); yuz(k + 1, k + A + 2, k + A + 1); } else { yuz(k, k + 1, k + A + 2); yuz(k, k + A + 2, k + A + 1); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); dag = new T.Mesh(g, dagM); dagM.side = T.DoubleSide; dag.frustumCulled = false; S.add(dag);
    }
    function ss0(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

    /* yol kenarı köyleri */
    const cam2 = M(0xffd27a, { emissive: 0xffa93a, emissiveIntensity: 1 }), KARM = F(0xf7fbfd);
    function evcik(tip, buyuk) {
      const g = new T.Group(), cat = (w, h, d, y, c) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(0, h); s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0); return mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), F(c), 0, y, 0); };
      if (tip === 'yurt') { g.add(cyl(2, 2, 1.5, F(0xf1e7d6), 0, .75, 0, 18), mesh(new T.ConeGeometry(2.25, 1.1, 18), KARM, 0, 2.05, 0), cyl(2.03, 2.03, .18, 0xb5402f, 0, 1.3, 0, 18), box(.8, 1.2, .1, 0x2f6f9a, 0, .6, 2)); return g; }
      if (tip === 'iglo') { const b = mesh(new T.IcosahedronGeometry(2.1, 2), F(0xe4f4fa), 0, 0, 0), t = cyl(.8, .8, 1.5, F(0xd6ecf5), 0, .25, 2.2, 14); t.rotation.x = Math.PI / 2; g.add(b, t, ball(.55, .55, .1, 0x274a5c, 0, .2, 2.93)); return g; }
      const r = { tas: 0xa79c90, ahsap: 0x9a6338, kirmizi: 0xb8392f, istasyon: 0xe0a02c }[tip], w = buyuk ? 4.4 : 3.2, h = buyuk ? 2.5 : 2, d = 3;
      g.add(box(w, h, d, F(r), 0, h / 2, 0), cat(w, 1.6, d, h, r)); const a = Math.atan2(1.6, w / 2), l = Math.hypot(1.6, w / 2) + .5; [-1, 1].forEach(s => { const p = box(l, .14, d + .8, F(0x4a3428), s * w / 4, h + .82, 0), k = box(l, .2, d + .9, KARM, s * w / 4, h + .99, 0); p.rotation.z = k.rotation.z = -s * a; p.position.x += s * .08; k.position.x += s * .08; g.add(p, k); });
      g.add(box(.7, 1.3, .1, 0x4a2d1d, 0, .65, d / 2), box(.7, .6, .08, cam2, -w * .32, 1.2, d / 2 + .02), box(.7, .6, .08, cam2, w * .32, 1.2, d / 2 + .02), box(.45, 1.3, .45, 0x77655c, w * .25, h + 1.5, -.5)); if (tip === 'ahsap') for (let i = 0; i < 6; i++) g.add(box(w + .06, .05, d + .06, 0x7c4c29, 0, .25 + i * h / 6, 0)); return g;
    }
    let evler = [], duman = [];
    function evKur() { evler.forEach(sil); evler = []; for (let i = 0; i < 6; i++) { const e = evcik(cfg.ev); e.position.set(yan(i) * (BANK + 6 + hash(i, 4) * 8), -.05, -i * 42 - 20); e.rotation.y = -yan(i) * (.6 + hash(i, 2) * .7); e.scale.setScalar(1.15); S.add(e); evler.push(e); } }

    /* ---------- engel parçaları, para ---------- */
    const PARA = new T.CylinderGeometry(.42, .42, .1, 24).rotateX(Math.PI / 2), altin = M(0xffc93a, { metalness: .55, roughness: .3, emissive: 0x7a4a00, emissiveIntensity: .5 });
    function kayaB() { const g = new T.Group(), a = mesh(kayaGeo, VC, 0, .5, 0); a.userData.ort = 1; a.scale.setScalar(.85); g.add(a); return g; }
    function tomruk(w = 2.3, r = .34) { const g = new T.Group(), a = cyl(r, r, w, F(0x6b4630), 0, r, 0); a.rotation.z = Math.PI / 2; g.add(a); [-1, 1].forEach(s => { const k = cyl(r * .85, r * .85, .02, 0xd9b27c, s * w / 2, r, 0); k.rotation.z = Math.PI / 2; g.add(k); }); const k = ball(w * .42, r * .4, r * .8, KARM, 0, r * 1.85, 0); g.add(k); return g; }
    function esya(tip, l, s) {
      let g; if (tip === 'para') { g = new T.Group(); const c = mesh(PARA, altin, 0, 1, 0); c.userData.ort = 1; g.add(c); g.don = c; } else if (tip === 'kaya') g = kayaB(); else if (tip === 'tomruk') g = tomruk(); else { g = new T.Group(); const b = mesh(BALL, KARM, 0, .15, 0); b.scale.set(1.15, .75, 1); g.add(b); }
      g.position.set(laneX(l), 0, -s); S.add(g); return { g, tip, l, s, at() { sil(g); } };
    }

    /* ---------- geçit (harita) ---------- */
    const cells = {}; let gec = null, base = 0, harita = null, lv = null; const rowZ = r => -(base + r * CELL);
    function gecit(level, vi, s0) {
      if (gec) sil(gec); gec = new T.Group(); S.add(gec); lv = level; harita = level.maps[vi]; base = s0; for (const k in cells) delete cells[k]; const N = harita.length - 1, gece = 0;
      const lm = new T.MeshBasicMaterial({ color: 0x7fa9bb, transparent: true, opacity: .8 });
      for (let r = 0; r <= N; r++) { [-1.5, -.5, .5, 1.5].forEach(k => gec.add(mesh(new T.BoxGeometry(.08, .02, 1.8), lm, k * LANE, .03, rowZ(r), 0))); const p = new T.Group(); p.add(cyl(.05, .05, 1.1, 0x7a4826, 0, .55, 0, 6)); const t = sprite(String(r), { bg: r === N ? '#d9322b' : '#ffffff', fg: r === N ? '#fff' : '#14333d', h: .62 }); t.position.y = 1.35; p.add(t); p.position.set(LANE * 1.5 + .5, 0, rowZ(r)); gec.add(p); }
      harita.forEach((s, r) => [...s].forEach((ch, l) => {
        const g = new T.Group(); g.position.set(laneX(l), 0, rowZ(r));
        if (ch === 'K') g.add(kayaB()); else if (ch === 'P') { const b = kutu(1); b.position.y = .75; g.add(b); g.bob = b; }
        else if (ch === 'C') { const sh = (k, col, y) => { const p = new T.Shape(), n = 11, w = LANE * .47 * k, up = [], dn = []; for (let i = 0; i <= n; i++) { const u = -w + 2 * w * i / n, e = i % n ? 1 : .15; up.push([u, (.32 + (i % 2) * .22) * k * e]); dn.push([u, -(.3 + ((i + 1) % 2) * .24) * k * e]); } p.moveTo(...up[0]); up.concat(dn.reverse()).forEach(v => p.lineTo(...v)); g.add(mesh(new T.ShapeGeometry(p).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: col }), 0, y, 0, 0)); }; sh(1.12, 0xffffff, .035); sh(1, 0x2f9ab8, .045); sh(.8, 0x0b4560, .055); }
        else return; gec.add(g); cells[r + ',' + l] = g;
      })); gecitSifir();
    }
    function kutu(k) { const b = new T.Group(); b.add(box(.85 * k, .65 * k, .65 * k, 0xc98a4e, 0, 0, 0), box(.88 * k, .68 * k, .14 * k, 0xf6f2ea, 0, 0, 0), box(.1 * k, .34 * k, .02, 0xd9322b, 0, 0, .335 * k), box(.34 * k, .1 * k, .02, 0xd9322b, 0, 0, .335 * k)); return b; }
    function gecitSifir() { Object.values(cells).forEach(c => { c.visible = true; c.scale.setScalar(1); c.position.y = 0; }); Object.assign(ben, { x: laneX(lv.lane ?? 1), z: rowZ(0), yaw: 0, run: 0, lie: 0, bumps: [], shake: 0, jy: 0 }); ben.load.clear(); if (lv.kosum) ben.kopek([]); else if (lv.isim) ben.kopek(PK.DOGS.map(a => ({ ad: a, q: IRK[ADLI[a]] }))); }
    function gecitBitir() { if (gec) sil(gec); gec = null; for (const k in cells) delete cells[k]; ben.bumps = []; ben.load.clear(); }

    /* ---------- olay sahneleri ---------- */
    let olay = null;
    function ayi(kutup = cfg.buzdagi || cfg.ev === 'istasyon') {
      const g = new T.Group(), c = kutup ? 0xf3efe4 : 0x5a3c28, d = kutup ? 0xe0d8c6 : 0x7d5a40;
      g.add(ball(.75, .8, 1.15, c, 0, 1.25, .2), ball(.68, .75, .65, c, 0, 1.4, -.6)); const h = new T.Group(); h.position.set(0, 1.75, -1.25); h.add(ball(.42, .4, .42, c, 0, 0, 0), ball(.22, .18, .28, d, 0, -.1, -.36), ball(.09, .07, .07, 0x111111, 0, -.02, -.62)); [-1, 1].forEach(s => h.add(ball(.14, .15, .08, c, .3 * s, .35, .05), ball(.05, .055, .04, 0x111111, .16 * s, .1, -.38))); g.add(h);
      g.legs = [[-.42, -.6], [.42, -.6], [-.42, .8], [.42, .8]].map(([x, z]) => { const l = new T.Group(); l.position.set(x, .95, z); l.add(cyl(.24, .22, .85, c, 0, -.4, 0), ball(.25, .14, .3, c, 0, -.82, -.06)); g.add(l); return l; }); g.head = h; return g;
    }
    function ates(b = 1) { const g = new T.Group(); for (let i = 0; i < 5; i++) { const o = cyl(.07, .08, .9, 0x5a3a26, 0, .16, 0, 7); o.rotation.set(1.2, i * 1.256, 0, 'YXZ'); g.add(o); } for (let i = 0; i < 9; i++) { const k = mesh(KABA, F(0x77848c), Math.sin(i * .7) * .62, .08, Math.cos(i * .7) * .62); k.scale.setScalar(.14); g.add(k); } g.al = [[.3, .95, 0xff7a1a], [.2, .7, 0xffc13a], [.1, .42, 0xfff2b0]].map(([r, h, c]) => { const m = new T.Mesh(new T.ConeGeometry(r, h, 9).translate(0, h / 2, 0), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .62, depthWrite: false, toneMapped: false })); m.position.y = .12; g.add(m); return m; }); g.guc = b; return g; }
    function olayKur(tip) {
      olayBitir(); const g = new T.Group(); g.position.set(ben.x, 0, ben.z); S.add(g); olay = { tip, g, a: [] }; const o = olay;
      if (tip === 'kurt') for (let i = 0; i < 4; i++) { const d = dog(KURT); d.ud.kos.visible = false; d.position.set(-4 + i * 2.6 + (i % 2) * .5, 0, -8 - (i % 2) * 2.2); d.rotation.y = Math.PI + (i - 1.5) * -.16; g.add(d); o.a.push(d); }
      else if (tip === 'ayi') { const b = ayi(); b.position.set(.4, 0, -8.5); b.rotation.y = Math.PI - .15; g.add(b); o.a.push(b); }
      else if (tip === 'agac') { const l = tomruk(12, .55); l.position.set(0, 0, -6); g.add(l); for (let i = 0; i < 9; i++) { const c = mesh(new T.ConeGeometry(.8, 1.7, 7), F(i % 2 ? 0x24694f : 0xeef5f7), 2.2 + i * .55, .9, (i % 3 - 1) * .7); c.rotation.z = -1.3; l.add(c); } o.a.push(l); }
      else if (tip === 'cig') { for (let i = 0; i < 16; i++) { const b = mesh(KABA, KARM, (hash(i, 1) - .5) * 13, .5, -7 - hash(i, 2) * 5); b.scale.setScalar(.6 + hash(i, 3) * 1.3); g.add(b); o.a.push(b); } }
      else if (tip === 'ates') { const a = ates(0); a.position.set(2.6, 0, 1.4); g.add(a); o.ates = a; }
    }
    async function olaySon() {
      if (!olay) return; const o = olay, t = o.tip;
      if (t === 'kurt') await tw(1500, k => o.a.forEach((d, i) => { const s = i < 2 ? -1 : 1; d.kos = 1; d.rotation.y = s < 0 ? 1.2 : -1.2; d.position.x += s * .16 * (.4 + k) * speed; d.position.z -= .1 * speed; }));
      else if (t === 'ayi') await tw(2300, k => { const b = o.a[0]; b.yuru = 1; b.rotation.y = Math.PI - .15 + Math.min(1, k * 3) * 1.6; if (k > .2) { b.position.x -= .085 * speed; b.position.z -= .02 * speed; } });
      else if (t === 'agac') await tw(1200, k => { o.a[0].position.x = k * 15; o.a[0].rotation.y = k * -.5; o.a[0].position.y = Math.sin(k * 3.1) * .8; });
      else if (t === 'cig') await tw(1100, k => o.a.forEach((b, i) => { b.position.x += (i % 2 ? 1 : -1) * .2 * speed; b.position.y = .5 - k * 1.8; }));
      else if (t === 'ates') { for (let i = 0; i < 3; i++) burst(ben.x + 2.6, .6, ben.z + 1.4, [0xffc13a, 0xff7a1a], 10, 4); ben.lie = 1; await tw(2600, k => { o.ates.guc = Math.min(1.25, k * 3); }); ben.lie = 0; }
      else await tw(500, () => { }); olayBitir();
    }
    function olayBitir() { if (olay) sil(olay.g); olay = null; }

    /* ---------- yabani hayvanlar ---------- */
    const hayvanlar = [];
    function geyik(b) {
      const g = new T.Group(), a = 0x8a6242, k = 0xe9dcc6; g.add(ball(.36, .42, .8, a, 0, 1.45, .1), ball(.3, .36, .3, a, 0, 1.5, -.5), ball(.26, .2, .5, k, 0, 1.2, .1), ball(.12, .16, .08, 0xffffff, 0, 1.6, .9)); const by = cyl(.13, .2, .8, k, 0, 1.95, -.78, 10); by.rotation.x = -.5; g.add(by);
      const h = new T.Group(); h.position.set(0, 2.38, -.98); h.add(ball(.15, .15, .2, a, 0, 0, 0), ball(.09, .085, .18, a, 0, -.05, -.22), ball(.045, .04, .04, 0x15181b, 0, -.04, -.39)); [-1, 1].forEach(s => { h.add(ball(.03, .035, .025, 0x15181b, .13 * s, .04, -.08)); const e = ball(.05, .04, .14, a, .2 * s, .08, .06); e.rotation.y = -s * 1; h.add(e); if (b) { const v = 0xcbb493, m = cyl(.022, .035, .75, v, .2 * s, .45, .08, 6); m.rotation.z = -s * .45; h.add(m); [[.3, .55, .5], [.4, .75, .42], [.18, .4, .34]].forEach(q => { const c = cyl(.014, .024, q[2], v, q[0] * s, q[1], -.06, 5); c.rotation.set(-.6, 0, -s * .15); h.add(c); }); } }); g.add(h); g.head = h;
      g.legs = [[-.2, -.5], [.2, -.5], [-.2, .62], [.2, .62]].map(([x, z]) => { const l = new T.Group(); l.position.set(x, 1.2, z); l.add(cyl(.075, .05, 1.1, a, 0, -.52, 0, 8), ball(.065, .06, .09, 0x2b211b, 0, -1.1, -.02)); g.add(l); return l; }); g.scale.setScalar(b ? 1.08 : .92); return g;
    }
    function tavsan() { const g = new T.Group(), a = 0xf6f3ee; g.add(ball(.16, .17, .25, a, 0, .24, 0), ball(.12, .12, .13, a, 0, .42, -.22), ball(.07, .07, .07, 0xffffff, 0, .28, .25)); [-1, 1].forEach(s => { const e = ball(.03, .16, .025, a, .05 * s, .62, -.16); e.rotation.x = .35; g.add(e, ball(.018, .02, .015, 0x111111, .08 * s, .45, -.31)); }); g.legs = []; return g; }
    function hayvan(tip, n = 0) {
      const g = tip === 'geyik' ? geyik(n % 2 === 0) : tip === 'tavsan' ? tavsan() : tip === 'ayi' ? ayi(n > 0) : dog({ a: 0xd9712c, b: 0xffffff, m: 0xffffff, k: 1, s: .72 }); if (tip === 'tilki') g.ud.kos.visible = false; S.add(g); const o = { g, tip, run: 1, f: n * 1.7, sil() { const i = hayvanlar.indexOf(o); if (i >= 0) hayvanlar.splice(i, 1); sil(g); } }; hayvanlar.push(o); return o;
    }
    function hayvanGun(dt) {
      for (const o of hayvanlar) { const g = o.g; o.f += dt * (o.tip === 'ayi' ? 12 : o.tip === 'geyik' ? 8 : 15) * Math.max(.2, o.run);
        if (o.tip === 'tilki') dogPoz(g, o.run, 0, 1, 0, 0); else if (o.tip === 'tavsan') g.position.y = Math.abs(Math.sin(o.f * .6)) * .45 * o.run;
        else { g.legs.forEach((l, i) => { l.rotation.x = Math.sin(o.f + (o.tip === 'ayi' ? (i > 1 ? 2.3 : 0) + (i % 2) * .4 : (i === 0 || i === 3 ? 0 : 3.14))) * (o.tip === 'ayi' ? .85 : .5) * o.run; }); if (o.tip === 'ayi') { g.position.y = Math.abs(Math.sin(o.f * .5)) * .16 * o.run; g.rotation.x = Math.sin(o.f) * .05 * o.run; } g.head.rotation.x = Math.sin(o.f * .5) * .08; } }
    }

    /* ---------- dağ evi ---------- */
    let ev = null, mod = 'yol', oturma = 'bahce'; const EVX = 1000;
    function sandalye(c) { const g = new T.Group(); g.add(box(.62, .07, .6, c, 0, .5, 0), box(.62, .75, .07, c, 0, .9, .3)); [[-.26, -.25], [.26, -.25], [-.26, .27], [.26, .27]].forEach(p => g.add(box(.07, .5, .07, c, p[0], .25, p[1]))); return g; }
    function masa(r = .55) { const g = new T.Group(); g.add(cyl(r, r, .07, 0x9a6338, 0, .78, 0, 20), cyl(.06, .06, .75, 0x5f3b22, 0, .38, 0), cyl(.3, .34, .05, 0x5f3b22, 0, .03, 0)); return g; }
    function evKurIc(kisiler) {
      if (ev) sil(ev.g); const g = new T.Group(); g.position.x = EVX; S.add(g); ev = { g, buhar: [], ates: [], misafir: [], kopek: [] };
      const kos = (h, x, y, z, r) => { otur(h); h.position.set(x, y - .18, z); h.rotation.y = r; g.add(h); const k = kupa([0xffffff, 0xd9322b, 0x2f6f7d][ev.buhar.length % 3]); h.arms[1].add(k); k.position.set(0, -.56, .1); k.rotation.x = -1.2; ev.buhar.push(k); return h; };
      /* bahçe */
      const b = new T.Group(); g.add(b); ev.bahce = b; for (let i = 0; i < 16; i++) b.add(box(11, .12, .46, i % 2 ? 0x8d5b36 : 0x99663e, 0, -.02, -3.4 + i * .5, 0));
      for (let i = 0; i < 12; i++) b.add(box(.09, .9, .09, 0x6b4630, -5.4 + i * .98, .45, -3.5)); b.add(box(11, .1, .16, 0x6b4630, 0, .92, -3.5), box(11, .09, .3, KARM, 0, 1.01, -3.5));
      const dis = evcik('ahsap', 1); dis.scale.set(2.3, 1.7, 1.5); dis.position.set(1, 0, 8.6); dis.rotation.y = Math.PI; b.add(dis);
      const m1 = masa(); m1.position.set(-.95, 0, -1.1); b.add(m1); const s1 = sandalye(0x7a4826); s1.position.set(0, 0, -.6); b.add(s1); ev.ben1 = insan(ben.o); kos(ev.ben1, 0, 0, -.65, .12); b.attach(ev.ben1); const kk = kupa(0x2f6f7d); kk.position.set(-.95, .9, -1.1); b.add(kk); ev.buhar.push(kk);
      const at1 = ates(1); at1.position.set(3, 0, -1.6); at1.scale.setScalar(1.3); b.add(at1); ev.ates.push(at1);
      [[4.6, -1.6, 1.35], [3.3, .3, .2], [1.6, -2.4, -1.9]].forEach((p, i) => { const k = kisiler[i]; if (!k) return; const s = sandalye(0x5f3b22); s.position.set(p[0], 0, p[1]); s.rotation.y = p[2]; b.add(s); const h = insan(k); kos(h, p[0], 0, p[1], p[2]); b.attach(h); const t = sprite(k.ad, { bg: k.css, fg: '#fff', h: .3 }); t.position.y = 2.1; h.add(t); (ev.misafir[i] ||= []).push(h); });
      for (let i = 0; i < 4; i++) { const d = dog(IRK[cfg.irk]); d.ud.kos.visible = false; d.position.set(-3.6 + i * .95, 0, -2.1 + (i % 2) * 1.2); d.rotation.y = .5 - i * .5; b.add(d); ev.kopek.push(d); }
      /* veteriner */
      const vt = insan({ renk: 0xf3f6f7, atki: 0x2f9e8f }); vt.goz.visible = false; vt.at.visible = false; vt.position.set(-2.9, 0, .55); vt.rotation.y = .25; vt.arms.forEach(a => { a.rotation.x = 1.1; }); vt.add(box(.07, .24, .02, 0xd9322b, .13, 1.12, -.29), box(.24, .07, .02, 0xd9322b, .13, 1.12, -.29)); const cnt = new T.Group(); cnt.add(box(.55, .36, .3, 0xffffff, 0, .2, 0), box(.07, .22, .02, 0xd9322b, 0, .2, -.16), box(.22, .07, .02, 0xd9322b, 0, .2, -.16)); cnt.position.set(-3.6, .04, .5); b.add(vt, cnt); ev.vet = vt; const vy = sprite('Veteriner', { bg: '#2f9e8f', fg: '#fff', h: .3 }); vy.position.y = 2.15; vt.add(vy);
      for (let i = 0; i < 22; i++) { const u = i / 21, l = ball(.06, .07, .06, M(0xffe2a0, { emissive: 0xffb347, emissiveIntensity: 2.2 }), -5.4 + u * 10.8, 2.9 - Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI * 3) * .4, -3.5); b.add(l); } [-5.4, -1.8, 1.8, 5.4].forEach(x => b.add(cyl(.05, .06, 2.9, 0x6b4630, x, 1.45, -3.5)));
      for (let i = 0; i < 16; i++) { const t = new T.Mesh(camGeo, VC); t.userData.ort = 1; t.castShadow = true; const s = i % 2 ? 1 : -1; t.position.set(s * (8 + hash(i, 8) * 16), -.3, -6 - hash(i, 9) * 30); t.scale.setScalar(.9 + hash(i, 5) * .9); g.add(t); }
      const tepe = mesh(yigin, bankM, 0, -5.8, -26, 0); tepe.userData.ort = 1; tepe.scale.set(60, 5, 20); g.add(tepe);
      /* içerisi: bahçenin 40 birim yanında, aynı manzaraya bakar */
      const c = new T.Group(); c.position.set(60, 0, 0); g.add(c); ev.ic = c; const dv = 0xa87446, W = 9.6, zp = -3;
      for (let i = 0; i < 20; i++) c.add(box(W, .06, .42, i % 2 ? 0x7d4f2e : 0x875737, 0, -.03, -2.8 + i * .43, 0));
      const duvar = (w, h, x, y, z, d = .2) => c.add(box(w, h, d, M(dv, { roughness: .8 }), x, y, z)); duvar(1.7, 3.6, -3.95, 1.8, zp); duvar(3.5, 3.6, 3.05, 1.8, zp); duvar(4.4, .95, -.9, .47, zp); duvar(4.4, .55, -.9, 3.33, zp);
      c.add(box(.2, 3.6, 9, dv, -W / 2, 1.8, 1.2), box(.2, 3.6, 9, dv, W / 2, 1.8, 1.2), box(W, .15, 9, 0x6b4327, 0, 3.65, 1.2)); for (let i = 0; i < 9; i++) c.add(box(.05, .03, .24, 0x7c4c29, 0, 0, 0)); [-3, 0, 3].forEach(x => c.add(box(.24, .24, 9, 0x54331d, x, 3.5, 1.2)));
      [-3.1, -.9, 1.3].forEach(x => c.add(box(.1, 2.15, .12, 0xf4ead8, x, 2, zp + .06))); [.97, 2, 3.03].forEach(y => c.add(box(4.5, .1, .12, 0xf4ead8, -.9, y, zp + .06))); c.add(box(4.7, .08, .5, 0x8d5b36, -.9, .95, zp + .3)); [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) c.add(box(.16, 2.5, .08, 0xb8392f, -.9 + s * (2.45 + i * .16), 1.95, zp + .22 + (i % 2) * .06)); });
      const m2 = masa(.62); m2.position.set(-1.9, 0, -1.6); c.add(m2); const k2 = kupa(0xffffff), k3 = kupa(0xd9322b); k2.position.set(-1.75, .9, -1.75); k3.position.set(-2.2, .9, -1.5); c.add(k2, k3); ev.buhar.push(k2, k3); const s2 = sandalye(0x7a4826); s2.position.set(-.85, 0, -1.35); s2.rotation.y = .3; c.add(s2);
      ev.ben2 = insan(ben.o); kos(ev.ben2, 0, 0, 0, 0); c.add(ev.ben2); ev.ben2.position.set(-.85, -.18, -1.4); ev.ben2.rotation.y = .3;
      const s3 = sandalye(0x7a4826); s3.position.set(1.5, 0, .75); s3.rotation.y = -.72; c.add(s3); ev.yer = { cam: [-.85, -.18, -1.4, .3], soba: [1.5, -.18, .7, -.72] };
      const so = new T.Group(); so.position.set(3.4, 0, -1.7); c.add(so); so.add(box(1, .95, .8, 0x2b2b2f, 0, .75, 0), box(1.12, .08, .92, 0x1d1d20, 0, 1.26, 0), cyl(.13, .13, 2.4, 0x2b2b2f, 0, 2.45, -.1), box(.62, .5, .05, M(0xff8a2a, { emissive: 0xff6a10, emissiveIntensity: 2 }), 0, .72, .41)); [[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]].forEach(p => so.add(box(.08, .3, .08, 0x1d1d20, p[0], .15, p[1]))); const cay = new T.Group(); cay.add(ball(.2, .17, .2, M(0xc9ced3, { metalness: .7, roughness: .3 }), 0, .15, 0), ball(.13, .12, .13, M(0xc9ced3, { metalness: .7, roughness: .3 }), 0, .4, 0)); cay.position.set(.2, 1.3, 0); so.add(cay); ev.buhar.push(cay);
      c.add(ball(.16, .16, .16, M(0xffe9bd, { emissive: 0xffd080, emissiveIntensity: 1.7 }), -.8, 3.1, .8));
      c.add(cyl(1.7, 1.7, .03, 0xa8322b, 2.4, .02, .5, 32), cyl(1.3, 1.3, .035, 0xe9d9bd, 2.4, .022, .5, 32), cyl(.9, .9, .04, 0x2f6f7d, 2.4, .024, .5, 32));
      [[2, -.1, -1.15], [3.3, .9, -.2], [4.2, .1, .9]].forEach((p, i) => { const k = kisiler[i]; if (!k) return; const s = sandalye(0x5f3b22); s.position.set(p[0], 0, p[1]); s.rotation.y = p[2]; c.add(s); const h = insan(k); kos(h, 0, 0, 0, 0); c.add(h); h.position.set(p[0], -.18, p[1]); h.rotation.y = p[2]; const t = sprite(k.ad, { bg: k.css, fg: '#fff', h: .26 }); t.position.y = 2.05; h.add(t); (ev.misafir[i] ||= []).push(h); });
      for (let i = 0; i < 3; i++) { c.add(box(1.7, .06, .3, 0x6b4327, 3.6, 2.1 + i * .5, zp + .28)); for (let j = 0; j < 5; j++) c.add(cyl(.08, .08, .22, [0xb8392f, 0x2f6f7d, 0xf4c542, 0x5a8a4a, 0xf4ead8][(i + j) % 5], 2.95 + j * .32, 2.24 + i * .5, zp + .3, 10)); }
      const d = dog(IRK[cfg.irk]); d.ud.kos.visible = false; d.position.set(3.1, 0, 1.15); d.rotation.y = .5; d.scale.multiplyScalar(.85); c.add(d); ev.kopek.push(d);
    }

    /* ---------- finiş ---------- */
    let fin = null;
    function finisKur(s) { if (fin) sil(fin); fin = new T.Group(); fin.position.z = -s; S.add(fin); const w = BANK * 2 - 1; [-1, 1].forEach(k => fin.add(cyl(.14, .18, 6, 0x7a4826, k * w / 2, 3, 0))); const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#d9322b'; x.fillRect(0, 0, 1024, 128); for (let i = 0; i < 32; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#fff' : '#12313b'; x.fillRect(i * 32, j ? 112 : 0, 32, 16); } x.fillStyle = '#fff'; x.font = '800 84px "Baloo 2",system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VARIŞ: ' + (cfg.ad || '').toLocaleUpperCase('tr'), 512, 70, 960); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; fin.add(mesh(new T.PlaneGeometry(w, w / 8), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, toneMapped: false }), 0, 5.2, 0, 0)); [-1, 1].forEach(k => { for (let i = 0; i < 3; i++) { const e = evcik(cfg.ev, i === 1); e.position.set(k * (BANK + 5 + i * 5), 0, -8 - i * 6); e.rotation.y = -k * .6; e.scale.setScalar(1.25); fin.add(e); } }); }

    /* ---------- parçacık, canlandırma ---------- */
    let tnow = 0, tweens = [], gen = 0, speed = 1, parts = [];
    function tw(ms, f, ease) { return new Promise(ok => tweens.push({ t: 0, ms, ok, f: k => f(ease === 0 ? k : k * k * (3 - 2 * k)) })); }
    function stopAll() { gen++; const l = tweens; tweens = []; l.forEach(t => t.ok()); }
    const pm = {}; function burst(x, y, z, col, n, up = 3) { if (parts.length > 160) return; for (let i = 0; i < n; i++) { const c = Array.isArray(col) ? col[i % col.length] : col, o = new T.Mesh(KABA, pm[c] ||= new T.MeshBasicMaterial({ color: c })); o.scale.setScalar(.04 + Math.random() * .06); o.position.set(x, y, z); S.add(o); parts.push({ o, v: new T.Vector3(Math.random() * 4 - 2, up * (.5 + Math.random()), Math.random() * 4 - 2), l: 1 + Math.random() * .6 }); } }
    function buhar(p, b) { const o = new T.Mesh(KABA, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3, depthWrite: false })); o.position.copy(p); o.scale.setScalar(b ? .25 : .03); S.add(o); parts.push({ o, v: new T.Vector3(b ? .5 : .02, b ? 1.1 : .35, 0), l: b ? 2.6 : 1.4, s: b ? .3 : .06 }); }
    function pop(txt, x, y, z) { const s = sprite(txt, { bg: '#ffffff', top: 1, h: .6 }); s.position.set(x, y, z); S.add(s); return tw(900, k => { s.position.y = y + k * .7; s.material.opacity = k < .7 ? 1 : (1 - k) / .3; }, 0).then(() => { S.remove(s); s.material.map.dispose(); s.material.dispose(); }); }
    async function anim(e) {
      const st = ben;
      if (e.k === 'git') { const z0 = st.z, z1 = rowZ(e.row); st.run = 1; await tw(400, k => { st.z = z0 + (z1 - z0) * k; }, 0); }
      else if (e.k === 'yan') { const x0 = st.x, x1 = laneX(e.lane); st.run = .7; await tw(480, k => { st.x = x0 + (x1 - x0) * k; st.yaw = -Math.sign(x1 - x0) * Math.sin(k * Math.PI) * .38; }); st.run = 0; }
      else if (e.k === 'zipla') { const z0 = st.z, z1 = rowZ(e.row); st.bumps.push(rowZ(e.from + 1)); st.run = 1; await tw(820, k => { st.z = z0 + (z1 - z0) * k; }, 0); burst(st.x, .2, st.z + 1, 0xffffff, 8, 1.5); st.run = 0; }
      else if (e.k === 'al') { const c = cells[e.row + ',' + e.lane]; burst(st.x, 1, st.z, [0xf4c542, 0xffffff, 0xd9322b], 12); await tw(380, k => { if (c) { c.scale.setScalar(1 - k); c.position.y = k * 2; } }); if (c) { c.visible = false; c.position.y = 0; } const n = e.kac - 1, b = kutu(.42); b.position.set(n % 2 ? .2 : -.2, .6 + Math.floor(n / 4) * .3, -.62 + (Math.floor(n / 2) % 2) * .36); st.load.add(b); }
      else if (e.k === 'bak') { st.run = 0; const d = st.dogs[0]; if (d) await tw(220, k => { d.ud.head.rotation.y = Math.sin(k * Math.PI * 2) * .4; }); }
      else if (e.k === 'besle') { const d = st.dogs.find(x => x.ud.ad === e.ad); if (d) { burst(st.x + d.ud.x, 1.4, st.z + d.ud.z, 0xe4637a, 8, 2); await tw(520, k => { d.ud.hop = Math.abs(Math.sin(k * Math.PI * 2)) * .45; }); d.ud.hop = 0; } }
      else if (e.k === 'kosum') { st.kopek(e.t.map(a => ({ ad: a, q: IRK[ADLI[a]] }))); await tw(500, () => { }); }
      else if (e.k === 'mola') { st.run = 0; await tw(300, k => { st.lie = k; }); pop('Mola', st.x, 2.4, st.z + 1); await tw(500, () => { }); await tw(250, k => { st.lie = 1 - k; }); }
      else if (e.k === 'yukle') { st.run = 0; await pop(e.kg + ' kg', st.sx, 2.6, st.z + 4.3); }
      else if (e.k === 'komut') { burst(st.x, 1.2, st.z, 0xffffff, 5, 2); await pop(e.t, st.x, 2.6, st.z + .5); }
      else if (e.k === 'stop') {
        const K = e.kind; if (K === 'yorgun' || K === 'gec') { st.run = 0; await tw(500, k => { st.lie = k; }); }
        else if (K === 'kaya' || K === 'catlak' || K === 'kar') { const x0 = st.x, z0 = st.z, dx = (laneX(e.l) - x0), dz = rowZ(e.r) - z0, lat = Math.abs(dx) > .1; st.run = 1; await tw(320, k => { st.x = x0 + dx * k * .35; st.z = z0 + (lat ? 0 : dz * k * .6); st.yaw = lat ? -Math.sign(dx) * .3 * k : 0; }); st.run = 0; burst(st.x, .3, st.z - .4, 0xffffff, 16, 2); await tw(420, k => { st.shake = Math.sin(k * 40) * .08 * (1 - k); }); st.shake = 0; }
        else await tw(420, k => { st.shake = Math.sin(k * 30) * .05 * (1 - k); });
      }
    }

    /* ---------- zaman ve hava ---------- */
    const gun = { t: .25, f: 0, sis: 0 }, c1 = new T.Color(), c2 = new T.Color(), U = new T.Color();
    const YZ = { alacaUst: 0x2f4f86, alacaAlt: 0xffab7c, geceUst: 0x020a18, geceAlt: 0x10384c };
    const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    function hava(dt) {
      const t = gun.t, gece = ss(.7, .78, t) * (1 - ss(.92, .99, t)), alaca = Math.max(ss(.58, .68, t) * (1 - ss(.72, .79, t)), ss(.9, .96, t) * (1 - ss(.985, 1, t)) + (t < .06 ? 1 - ss(0, .06, t) : 0) * .8); gun.gece = gece; const w = gun.f;
      const u = skyM.uniforms; u.a.value.set(cfg.ust).lerp(U.set(YZ.alacaUst), alaca * .8).lerp(U.set(YZ.geceUst), gece); u.b.value.set(cfg.alt).lerp(U.set(YZ.alacaAlt), alaca * .85).lerp(U.set(YZ.geceAlt), gece); if (w) { const g = .25 + .55 * (1 - gece); U.setRGB(g * .8, g * .9, g); u.b.value.lerp(U, w * .75); }
      u.n.value = gece; u.t.value = tnow; u.w.value = w; const el = Math.max(.12, Math.sin(Math.min(1, t / .7) * Math.PI) * .8), az = -.75 + t * 1.2; u.s.value.set(Math.sin(az), gece > .5 ? .45 : el * .62, -Math.cos(az)); u.sc.value.set(0xfff0d0).lerp(U.set(0xff8a4a), alaca).lerp(U.set(0xbfd8ff), gece); u.sc.value.multiplyScalar(gece > .5 ? .35 : 1);
      S.fog.color.copy(u.b.value); const uz = 460 - w * 410; S.fog.near = 60 - w * 56; S.fog.far = uz;
      sun.color.set(0xfff1dc).lerp(U.set(0xffb98a), alaca).lerp(U.set(0x9fc6f0), gece); sun.intensity = (3.1 - alaca * .9 - gece * 1.9) * (1 - w * .65); hemi.intensity = 1.55 - gece * .75 - alaca * .25; hemi.color.copy(u.a.value).lerp(U.set(0xffffff), .45); hemi.groundColor.set(cfg.kar).multiplyScalar(.75 - gece * .4);
      cam2.emissiveIntensity = .5 + gece * 2; karM.uniforms.l.value = 1 - gece * .3;
      karO.x += dt * (.6 + w * 13); karO.y -= dt * (1.5 + w * 4); karO.z += dt * (.3 + w * 7); karM.uniforms.o.value.copy(karO); fg.setDrawRange(0, Math.round(FN * Math.min(1, (.2 + w * .8) * ayar.kar))); karM.uniforms.k.value = .9;
    }

    /* ---------- kamera ---------- */
    const ayar = { kalite: 2, kar: 1 }, kul = { yaw: 0, pitch: 0, zoom: 1 }, V = new T.Vector3(), L = new T.Vector3(), O = new T.Vector3(), SP = new T.Spherical(), H = new T.Vector3(), P = new T.Vector3(0, 6, 12); let kov = false, kes = true, W = 0, Hh = 0, last = performance.now(), pay = [0, 0], payN = [0, 0], orbit = 0, kapak = true, sefer = 0;
    const oda = () => { if (mod !== 'ev') return null; const x = EVX; if (oturma === 'bahce') return [[x + .35, 1.35, -4], [1.2, .75, 6.3]]; if (oturma === 'vet') return [[x - 2.7, .85, .1], [.5, 1.25, -3.3]]; if (oturma === 'cam') return [[x + 60 - 1, 1.45, -3.2], [1.35, .45, 4.7]]; return [[x + 60 + 2.7, .95, -.7], [-2.3, 1.25, 4.9]]; };
    function kamera(dt) {
      const wide = cam.aspect > 1.1; let o = oda();
      if (o) { H.set(...o[0]); O.set(...o[1]); }
      else if (kapak) { const a = .72 + Math.sin(tnow * .14) * .12, u = wide ? 1 : 1.5; H.set(ben.sx, 1.45, ben.z + 1.7); O.set(Math.sin(a) * -9 * u, 1.3 * u, -Math.cos(a) * 8 * u); }
      else if (ben.sev) { orbit += dt * .22; H.set(ben.sx, 1.2, ben.z + 2.3); O.set(Math.sin(orbit - .8) * 7.6, 2, -Math.cos(orbit - .8) * 8.4); }
      else if (kov) { orbit = 0; H.set(ben.sx * .6, 1.6, ben.z + 2.5); O.set(-2.5, 5.2, wide ? 18 : 20); }
      else { orbit = 0; H.set(ben.sx * .7, gec ? 1.6 : 2.3, ben.z - (gec ? 4 : 4)); O.set(wide ? -.6 : 0, (gec ? 4.8 : 2.4) * (wide ? 1 : 1.15), (gec ? 15.5 : 15.6) * (wide ? 1 : 1.12)); if (ben.run > 1) O.z *= 1.12; }
      SP.setFromVector3(O); const ic = mod === 'ev'; SP.theta += ic ? Math.max(-1.1, Math.min(1.1, kul.yaw)) : kul.yaw; SP.phi = Math.max(.25, Math.min(1.56, SP.phi - kul.pitch)); SP.radius *= ic ? Math.max(.5, Math.min(1.12, kul.zoom)) : kul.zoom; O.setFromSpherical(SP); V.copy(H).add(O); if (V.y < .5) V.y = .5;
      const k = kes ? 1 : Math.min(1, dt * 5), kz = kes || !ic && !kapak && !ben.sev ? 1 : k; kes = false; const dz = V.z - P.z;
      /* ileri yönde kızağa kilitli, yanlarda yumuşak */
      if (sefer) { P.x += (V.x - P.x) * k; P.y += (V.y - P.y) * k; const oz = V.z - H.z; sefer = 1; ofz += (oz - ofz) * k; P.z = H.z + ofz; L.x += (H.x - L.x) * k; L.y += (H.y - L.y) * k; L.z = H.z; } else { P.lerp(V, k); L.lerp(H, k); ofz = V.z - H.z; }
      cam.position.copy(P); if (!ayar.sabit && gun.f > .3 && mod === 'yol') cam.position.x += Math.sin(tnow * 9) * .03 * gun.f; cam.lookAt(L);
      pay = pay.map((p, i) => p + (payN[i] - p) * Math.min(1, dt * 6)); cam.setViewOffset(W, Hh, kapak ? (wide ? -W * .17 : 0) : pay[0] / 2, kapak ? (wide ? 0 : Hh * .16) : pay[1] / 2, W, Hh);
    }
    let ofz = 12, tik = null, dogaZ = 0;
    function boyut() { const w = canvas.clientWidth, h = canvas.clientHeight; if (w && h && (w !== W || h !== Hh)) { W = w; Hh = h; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); karM.uniforms.px.value = h * R.getPixelRatio(); } }
    function frame(dt) {
      tnow += dt; boyut(); if (tik) tik(dt); hayvanGun(dt);
      for (const t of [...tweens]) { t.t += dt * 1000 * speed; const k = Math.min(1, t.t / t.ms); t.f(k); if (k >= 1) { const i = tweens.indexOf(t); if (i >= 0) tweens.splice(i, 1); t.ok(); } }
      gun.f += (gun.sis - gun.f) * Math.min(1, dt * .8); hava(dt);
      const ic = mod === 'ev', fx = ic ? EVX + (oturma === 'bahce' || oturma === 'vet' ? 0 : 60) : 0, fz = ic ? 0 : ben.z;
      ben.guncel(dt, speed); rakip.forEach(r => { r.gor(!ic && Math.abs(r.z - ben.z) < 170 && !kapak); if (r.sled.visible) r.guncel(dt, 1); });
      if (!ic) { dogaGun(fz); evler.forEach(e => { if (e.position.z > fz + 25) e.position.z -= 252; if (e.position.z < fz - 260) e.position.z += 252; }); }
      yer.position.set(fx, -.05, Math.round((fz - 110) / 5) * 5); yol.visible = !ic; yol.position.z = fz - 95; yolM.map && (yolM.map.offset.y = -(fz - 95) / 15 % 1);
      if (dag) dag.position.set(ic ? fx : ben.sx * .3, 0, fz); sky.position.set(fx, 0, fz); karM.uniforms.c.value.set(fx, 0, ic ? (oturma === 'bahce' || oturma === 'vet' ? 2 : -16) : fz + 12);
      const v = cfg.vir * .0011, e = cfg.egim * .0007, s = -ben.z; const bx = ic || kapak || gec && ben.sev ? 0 : Math.sin(s * .0063) * v + Math.sin(s * .0021 + 1) * v * .6, by = ic || kapak ? 0 : Math.sin(s * .0047 + 2) * e - .00022; const bk = Math.min(1, dt * 1.6), da = gec ? .35 : 1; BND.value.x += (bx * da - BND.value.x) * bk; BND.value.y += (by * da - BND.value.y) * bk;
      Object.values(cells).forEach((c, i) => { if (c.bob) { c.bob.position.y = .75 + Math.sin(tnow * 2.5 + i) * .1; c.bob.rotation.y = tnow * .8 + i; } }); esyalar.forEach(q => { if (q.g.don) q.g.don.rotation.y = tnow * 3 + q.s; });
      if (olay) { olay.a.forEach((d, i) => { if (olay.tip === 'kurt') dogPoz(d, d.kos ? 1.2 : 0, 0, 1, 0, 0), d.ud.tail.rotation.x = .9; if (olay.tip === 'ayi') { d.legs.forEach((l, j) => { l.rotation.x = d.yuru ? Math.sin(tnow * 6 + (j % 3 ? 3.1 : 0)) * .4 : 0; }); d.head.rotation.set(Math.sin(tnow * 1.4) * .1, Math.sin(tnow * .8) * .25, 0); } }); }
      [...(ev && ic ? ev.ates : []), ...(olay?.ates ? [olay.ates] : [])].forEach(a => { a.al.forEach((m, i) => { m.scale.set(a.guc * (1 + Math.sin(tnow * 11 + i * 2) * .14), a.guc * (1 + Math.sin(tnow * 14 + i) * .2) + .001, a.guc); m.rotation.y = tnow * (2 + i); }); });
      /* ışık sayısı hep aynı kalır; yoksa gölgelendiriciler yeniden derlenir ve oyun takılır */
      const at = olay?.ates || (ic && ev && (oturma === 'bahce' || oturma === 'vet') ? ev.ates[0] : null); if (at) { at.getWorldPosition(alev.position); alev.position.y += 1.1; alev.intensity = at.guc * (22 + Math.sin(tnow * 17) * 5); } else if (ic && ev) { alev.position.set(EVX + 63.4, 1, -.9); alev.intensity = 15 + Math.sin(tnow * 13) * 3; } else alev.intensity = 0; lamba.intensity = ic && oturma !== 'bahce' && oturma !== 'vet' ? 14 : 0;
      if (ev && ic) { ev.kopek.forEach(d => dogPoz(d, 0, 1, 1, 0, .04)); ev.misafir.forEach((l, i) => l.forEach(h => { h.arms[1].rotation.x = 1.25 + Math.max(0, Math.sin(tnow * .7 + i * 2)) * .75; h.hd.rotation.y = Math.sin(tnow * .5 + i * 2) * .35; })); [ev.ben1, ev.ben2].forEach(h => { h.arms[1].rotation.x = 1.25 + Math.max(0, Math.sin(tnow * .6)) * .75; }); if (Math.random() < dt * 9) { ev.buhar[Math.floor(Math.random() * ev.buhar.length)].getWorldPosition(H); H.y += .12; if (Math.abs(H.x - fx) < 12) buhar(H); } }
      if (!ic && evler.length && Math.random() < dt * 3) { const q = evler[Math.floor(Math.random() * 6)]; if (cfg.ev !== 'iglo' && cfg.ev !== 'yurt') { buhar(H.set(q.position.x, 4.9, q.position.z), 1); } }
      [ben, ...rakip].forEach(t => { if (t.run && t.sled.visible && Math.random() < dt * (t === ben ? 30 : 8) * (ayar.kalite ? 1 : .3)) burst(t.sx + (Math.random() < .5 ? -.42 : .42), .08 + t.jy, t.z + 5.7, 0xffffff, 1, 1.2); });
      parts = parts.filter(p => { p.l -= dt; if (p.s) { p.o.scale.addScalar(dt * p.s); p.o.material.opacity = Math.max(0, p.l * .16); } else p.v.y -= dt * 7; p.o.position.addScaledVector(p.v, dt); if (p.l <= 0 || p.o.position.y < -.2) { S.remove(p.o); if (p.s) p.o.material.dispose(); return false; } return true; });
      const sg = skyM.uniforms.s.value; sun.target.position.set(fx + (ic ? 0 : ben.x), 0, fz - 4); sun.position.copy(sun.target.position).add(V.set(sg.x * 34, Math.max(12, sg.y * 60), gun.gece > .5 ? 20 : -sg.z * -14 + 16)); fener.position.set(ben.sx + .5, 1.5, ben.z + 3.4); fener.intensity = ic ? 0 : gun.gece * 26 + gun.f * 6;
      kamera(dt); if (!ayar.cizme) R.render(S, cam);
    }
    const fener = new T.PointLight(0xffc06a, 0, 26, 1.3); const alev = new T.PointLight(0xff8a2f, 0, 14, 1.55), lamba = new T.PointLight(0xffd9a0, 0, 13, 1.4); lamba.position.set(EVX + 59.2, 3, .8); S.add(fener, alev, lamba); const esyalar = [];
    let oto = true; function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (oto) frame(dt); requestAnimationFrame(loop); } requestAnimationFrame(loop);

    /* fare ve dokunma ile bakış */
    const pt = new Map(); let ay = 0, bas = null, tikF = null;
    canvas.addEventListener('pointerup', e => { if (bas && performance.now() - bas[2] < 600 && tikF) tikF(e.clientX, e.clientY); bas = null; });
    /* kıvrılan yolda bir noktanın ekrandaki yeri */
    function ekran(x, y, z) { V.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); if (V.z > -.2) return null; const q = Math.max(0, -V.z - 9); V.x += BND.value.x * q * q; V.y += BND.value.y * q * q; V.applyMatrix4(cam.projectionMatrix); return [(V.x + 1) / 2 * W, (1 - V.y) / 2 * Hh]; }
    /* tıklanan yer: kızağın kendisi mi, yoksa yolun hangi şeridi mi? */
    function neresi(px, py) {
      const z = ben.z + 4.6, a = ekran(ben.sx, .1, z), b = ekran(ben.sx, 2, z + .6), r = ekran(ben.sx + 1, .1, z); if (a && b && r) { const u = Math.hypot(r[0] - a[0], r[1] - a[1]) * .85, k = Math.max(0, Math.min(1, ((px - a[0]) * (b[0] - a[0]) + (py - a[1]) * (b[1] - a[1])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) ** 2 || 1))); if (Math.hypot(px - a[0] - (b[0] - a[0]) * k, py - a[1] - (b[1] - a[1]) * k) < u) return { tip: 'kizak' }; }
      let en = 1e9, l = 1, yan = 0; for (let i = -1; i < 160; i++) for (let s = 0; s < 3; s++) { const q = ekran(laneX(s), 0, ben.z + 5 - i * .6); if (!q) continue; const d = Math.hypot(px - q[0], (py - q[1]) * 1.4); if (d < en) { en = d; l = s; const w = ekran(laneX(s) + LANE, 0, ben.z + 5 - i * .6); yan = w ? d / (Math.abs(w[0] - q[0]) || 1) : 0; } }
      return { tip: 'yol', serit: l, disari: yan > .9 && py > (ekran(0, 0, ben.z - 80)?.[1] ?? 0) };
    }
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); bas = pt.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; });
    canvas.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; if (bas) { if (Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 9) return; bas = null; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (pt.size === 1) bak(-dx * .006, dy * .004); p[0] = e.clientX; p[1] = e.clientY; if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ay) yakin(ay / d); ay = d; } });
    ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, e => { pt.delete(e.pointerId); ay = 0; })); canvas.addEventListener('wheel', e => { e.preventDefault(); yakin(Math.exp(e.deltaY * .001)); }, { passive: false });
    function bak(y, p) { kul.yaw += y; if (Math.abs(kul.yaw) > Math.PI) kul.yaw -= Math.sign(kul.yaw) * Math.PI * 2; kul.pitch = Math.max(-.5, Math.min(1, kul.pitch + p)); } function yakin(k) { kul.zoom = Math.max(.4, Math.min(2.6, kul.zoom * k)); } function sifirBak() { Object.assign(kul, { yaw: 0, pitch: 0, zoom: 1 }); }

    function etap(i, ad) { cfg = Object.assign({}, YER[i], { ad }); [yolM, yerM].forEach((m, k) => { m.color.set(k ? cfg.kar : cfg.yol); }); bankM.color.set(cfg.kar); yolM.map = kum[cfg.buz ? 1 : 0]; yolM.map.repeat.set(1, 260 / 15); yolM.roughness = cfg.buz ? .25 : .92; yolM.metalness = cfg.buz ? .08 : 0; yolM.needsUpdate = true; dagKur(cfg, i + 1); evKur(); Object.assign(ben, { x: 0, sx: 0, z: 0, yaw: 0, run: 0, lie: 0, jy: 0, sev: 0, bumps: [], shake: 0 }); gecitBitir(); olayBitir(); hayvanlar.slice().forEach(h => h.sil()); kov = false; mod = 'yol'; if (fin) { sil(fin); fin = null; } dogaKur(0); kes = true; ofz = 12; }
    function git(z) { ben.z = z; dogaKur(z); evler.forEach((e, i) => { e.position.z = z - i * 42 - 20; }); kes = true; }
    function kalite(k) { ayar.kalite = k; R.setPixelRatio(Math.min(devicePixelRatio || 1, [.8, 1.25, 2][k])); W = 0; R.shadowMap.enabled = k > 0; sun.castShadow = k > 0; const b = k === 2 ? 2048 : 1024; if (sun.shadow.mapSize.x !== b) { sun.shadow.mapSize.set(b, b); sun.shadow.map?.dispose(); sun.shadow.map = null; } [VC, bankM, yolM, yerM, ...Object.values(mats)].forEach(m => { m.needsUpdate = true; }); doga.forEach((d, i) => { if (i < 2) d.m.count = Math.round(d.a.length * [.4, .75, 1][k]); }); }
    kalite(2);
    return {
      ben: () => ben, gun, ayar, kalite, etap, git, gecit, gecitSifir, gecitBitir, anim, stopAll, olayKur, olaySon, olayBitir, esya: (...a) => { const e = esya(...a); esyalar.push(e); return e; }, esyaSil: e => { const i = esyalar.indexOf(e); if (i >= 0) esyalar.splice(i, 1); e.at(); }, burst, pop, finisKur, bak, yakin, sifirBak,
      takim(i) { ben.kopek([0, 1, 2, 3].map(() => ({ q: IRK[i] }))); }, kizak(q) { const e = ben; e.sil(); ben = Takim({ renk: 0xd9322b, atki: 0xf4c542, ...q }); Object.assign(ben, { x: e.x, z: e.z, sx: e.sx }); },
      rakipler(l) { rakip.forEach(r => r.sil()); rakip = l.map(q => { const t = Takim(q); t.kopek([0, 1].map(() => ({ q: IRK[q.irk] }))); return t; }); return rakip; },
      ev(k) { evKurIc(k); mod = 'ev'; kes = true; }, evOtur(o) { oturma = o; const q = ev?.yer[o]; if (q) { ev.ben2.position.set(q[0], q[1], q[2]); ev.ben2.rotation.y = q[3]; } kes = true; sifirBak(); }, evMisafir(i, v) { ev?.misafir[i]?.forEach(h => { h.visible = v; }); }, evCik() { mod = 'yol'; kes = true; sifirBak(); if (ev) { sil(ev.g); ev = null; } },
      hayvan, kovala(v) { kov = v; },
      hasta(l) { ben.dogs.forEach((d, i) => { const h = l.includes(i); d.ud.hasta = h; if (h && !d.ud.im) { const s = sprite('Hasta', { bg: '#d9322b', fg: '#fff', h: .34 }); s.position.set(i % 2 ? .3 : -.3, 1.85, -.2); d.add(s); d.ud.im = s; } if (d.ud.im) d.ud.im.visible = h; }); },
      evHasta(l) { ev?.kopek.slice(0, 4).forEach((d, i) => { d.ud.hasta = l.includes(i); }); }, iyiles() { for (let i = 0; i < 3; i++) setTimeout(() => burst(EVX - 2.4 + i * .5, 1, -1.6, [0xe4637a, 0x8fe08a, 0xffffff], 14, 3), i * 220); },
      sevin(v) { ben.sev = v ? 1 : 0; ben.run = 0; if (v) for (let i = 0; i < 4; i++) setTimeout(() => burst(ben.x + (i - 1.5) * 3, 3, ben.z - 1, [0xd9322b, 0xf4c542, 0x39b8a6, 0xffffff], 26, 5), i * 260); },
      setKapak(v) { kapak = v; kes = true; sefer = v ? 0 : 1; }, setPay(x, y) { payN = [x, y]; }, setHiz: s => { speed = s; }, setTik: f => { tik = f; }, setTikla: f => { tikF = f; }, neresi, ekran, frame, setOto: v => { oto = v; }, IRK, YER, LANE, laneX, CELL,
    };
  }
  root.Sahne = { create: c => { try { return create(c); } catch (e) { console.error(e); return null; } }, IRK, YER };
})(window);
