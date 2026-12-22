// NextRecap: bewegter Wellen-Hintergrund + echtes 3D-N (Modell aus Blender: n.bin)
import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, Mesh, Group, PlaneGeometry, BufferGeometry, BufferAttribute,
  ShaderMaterial, MeshPhysicalMaterial, MeshBasicMaterial, PMREMGenerator, Color, Vector2, Vector4, BackSide, SphereGeometry,
  NeutralToneMapping, SRGBColorSpace, DirectionalLight, DoubleSide
} from 'three';

export const WELLEN = `
precision highp float;
uniform vec2 uGroesse; uniform float uZeit; uniform float uPx; uniform vec4 uSchatten; uniform float uBreite;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
// Farben aus dem Logo: links Orange, rechts Magenta
vec3 lauf(float t){
  t=clamp(t,0.,1.);
  vec3 c=mix(vec3(.998,.490,.314),vec3(.995,.390,.315),smoothstep(0.,.30,t));
  c=mix(c,vec3(.975,.262,.372),smoothstep(.24,.52,t));
  c=mix(c,vec3(.972,.130,.440),smoothstep(.46,.74,t));
  return mix(c,vec3(.880,.085,.520),smoothstep(.70,1.,t));
}
// Eine geschwungene Flaeche: liegt auf der Seite, zu der die Normale zeigt
void welle(inout vec3 col, vec2 p, vec2 mitte, float winkel, float a, float k, float ph, float v, float schub, float ton, float t0){
  float t=uZeit*v, c=cos(winkel), s=sin(winkel);
  vec2 q=p-mitte; float x=c*q.x+s*q.y, y=-s*q.x+c*q.y;
  float kurve=a*sin(k*x+ph+t)+a*.38*sin(k*1.83*x+ph*2.1-t*.71)+a*.35*sin(t*.53+ph);
  float ab=a*k*cos(k*x+ph+t)+a*.38*k*1.83*cos(k*1.83*x+ph*2.1-t*.71);
  float d=(kurve-y)/sqrt(1.+ab*ab);
  float aussen=max(-d,0.);
  col*=1.-.105*vec3(.22,.85,.38)*exp(-aussen*aussen/.0045)*step(d,0.);
  vec3 f=lauf(t0+schub);
  float innen=max(d,0.);
  f*=1.+ton*exp(-innen/.17);
  f+=vec3(.055,.045,.04)*exp(-innen/.012);
  col=mix(col,f,smoothstep(-uPx,uPx,d));
}
void main(){
  vec2 uv=gl_FragCoord.xy/uGroesse;
  float asp=uGroesse.x/uGroesse.y, quer=smoothstep(.7,1.5,asp);
  vec2 p=vec2((uv.x-.5)*mix(asp,1.25,quer),uv.y);
  float t0=.47+mix(.52,.86,quer)*(uv.x-.5)+mix(.56,.26,quer)*(.5-uv.y);
  vec3 col=lauf(t0-.05);
  welle(col,p,vec2(.12,.84),.95,.075,4.2,.6,.21,.13,-.07,t0);
  welle(col,p,vec2(-.02,.66),.50,.070,4.6,2.4,-.18,.03,.09,t0);
  welle(col,p,vec2(.05,.47),.78,.080,3.9,4.1,.23,.12,-.08,t0);
  welle(col,p,vec2(.0,.28),-.32,.060,4.8,1.1,-.20,.07,.08,t0);
  welle(col,p,vec2(.03,.12),.42,.050,5.0,3.0,.19,.20,-.09,t0);
  // unten etwas tiefer, damit die weisse Schrift gut lesbar bleibt
  col*=mix(vec3(1.),vec3(.86,.55,.80),smoothstep(.36,.02,uv.y)*mix(1.,.6,quer));
  // Schatten des Logos, dreht sich mit
  vec2 q=(gl_FragCoord.xy-uSchatten.xy)/uSchatten.zw; q.x/=max(uBreite,.2);
  col*=mix(vec3(1.),vec3(.62,.30,.42),.60*exp(-dot(q,q)*2.2));
  col+=(h12(gl_FragCoord.xy)-.5)/170.;
  gl_FragColor=vec4(col,1.);
}`;

function geometrien(puffer) {
  const teile = new Uint32Array(puffer, 0, 1)[0], kopf = new Uint32Array(puffer, 4, teile * 2), anfang = 4 + teile * 8; let o = anfang; const liste = [];
  for (let i = 0; i < teile; i++) {
    const nv = kopf[i * 2], ni = kopf[i * 2 + 1];
    const roh = new Int16Array(puffer, o, nv * 3); o += nv * 6; o += (4 - ((o - anfang) % 4)) % 4;
    const nor = new Int8Array(puffer, o, nv * 4); o += nv * 4;
    const ind = new Uint16Array(puffer, o, ni); o += ni * 2; o += (4 - ((o - anfang) % 4)) % 4;
    const pos = new Float32Array(nv * 3); for (let j = 0; j < pos.length; j++) pos[j] = roh[j] / 30000;
    const n3 = new Float32Array(nv * 3);
    for (let j = 0; j < nv; j++) { const a = nor[j * 4], b = nor[j * 4 + 1], c = nor[j * 4 + 2], l = Math.hypot(a, b, c) || 1; n3[j * 3] = a / l; n3[j * 3 + 1] = b / l; n3[j * 3 + 2] = c / l; }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(n3, 3)); g.setIndex(new BufferAttribute(ind, 1));
    liste.push(g);
  }
  return liste;
}

// Studio aus Leuchtflaechen: spiegelt sich im Metall, waehrend sich das N dreht
function studio(renderer) {
  const s = new Scene();
  // neutral-dunkler Raum, damit Weiss weiss bleibt und die Flanken tuerkis glaenzen
  s.add(new Mesh(new SphereGeometry(20, 32, 16), new ShaderMaterial({
    side: BackSide, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;void main(){float h=v.y*.5+.5;vec3 c=mix(vec3(.10,.05,.07),vec3(.30,.27,.27),smoothstep(.2,1.,h));gl_FragColor=vec4(c,1.);}'
  })));
  const feld = (x, y, z, b, h, farbe, kraft) => {
    const m = new Mesh(new PlaneGeometry(b, h), new MeshBasicMaterial({ color: new Color(farbe).multiplyScalar(kraft), side: DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  feld(0, 9, 4, 12, 3, '#ffffff', 7);
  feld(-9, 3, 1, 1.6, 9, '#ffffff', 4.5);
  feld(-7, -2, -6, 2.6, 7, '#d8fbff', 7);
  feld(9, 1, 0, 1.6, 9, '#ffffff', 4.5);
  feld(7, 3, -7, 2.2, 7, '#d8fbff', 7);
  feld(0, -9, 1, 9, 1.4, '#ffd0d8', 5);
  feld(-4, 5, 9, 5, 2.4, '#ffffff', 2.2);
  const p = new PMREMGenerator(renderer); const t = p.fromScene(s, .012, .1, 60).texture; p.dispose(); return t;
}

export function starte(leinwand, platz, modellUrl, opt = {}) {
  const ruhig = opt.ruhig;
  const renderer = new WebGLRenderer({ canvas: leinwand, antialias: true, alpha: !!opt.nurLogo, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.foto });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.autoClear = false;

  const hg = new Scene(), hgKam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const u = { uGroesse: { value: new Vector2() }, uZeit: { value: 0 }, uPx: { value: .001 }, uSchatten: { value: new Vector4(0, 0, 1, 1) }, uBreite: { value: 1 } };
  const hgMat = new ShaderMaterial({ uniforms: u, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: opt.wellen || WELLEN, depthTest: false, depthWrite: false, toneMapped: false });
  const flaeche = new Mesh(new PlaneGeometry(2, 2), hgMat); flaeche.frustumCulled = false; hg.add(flaeche);

  const szene = new Scene(), kam = new PerspectiveCamera(24, 1, .1, 50); kam.position.z = 6;
  const logo = new Group(); szene.add(logo);
  // Begleiter rund ums N (z. B. Becher und Konfetti), im Massstab des N
  const umfeld = opt.deko ? new Group() : null, deko = umfeld ? opt.deko(umfeld) : null; if (umfeld) szene.add(umfeld);
  szene.environment = studio(renderer);
  const licht = new DirectionalLight('#ffffff', 2.3); licht.position.set(-1.5, 3, 6); szene.add(licht);

  let ort = null, da = 0, dreh = 0, tempo = 0, zieh = null, extra = null, naechste = 2.6, startZeit = 0, breite = 1, hoehe = 1;
  const FAKTOR = 24 * Math.PI / 180;

  function masse() {
    // nur bei echter Groessenaenderung: jedes setSize leert das Bild und kostet Zeit (Tastatur auf dem Handy)
    const nb = leinwand.clientWidth, nh = leinwand.clientHeight; if (nb === breite && nh === hoehe) return;
    if (nb !== breite) ort = null;
    breite = nb; hoehe = nh;
    const pr = Math.min(window.devicePixelRatio || 1, opt.maxPr || 2);
    renderer.setPixelRatio(pr); renderer.setSize(breite, hoehe, false);
    u.uGroesse.value.set(breite * pr, hoehe * pr); u.uPx.value = .9 / (hoehe * pr);
    kam.aspect = breite / hoehe; kam.updateProjectionMatrix();
  }
  masse(); addEventListener('resize', () => { masse(); bild(0); });

  fetch(modellUrl).then((r) => { if (!r.ok) throw new Error('Modell'); return r.arrayBuffer(); }).then((b) => {
    const [rand, flanke, tief, platte, fase] = geometrien(b);
    logo.add(new Mesh(rand, new MeshPhysicalMaterial(opt.silber
      ? { color: '#f1efed', emissive: '#ffffff', emissiveIntensity: .07, metalness: .7, roughness: .28, envMapIntensity: 1.7, clearcoat: .6, clearcoatRoughness: .12 }
      : { color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .16, metalness: .12, roughness: .3, envMapIntensity: .9, clearcoat: .6, clearcoatRoughness: .12 })));
    const metall = new MeshPhysicalMaterial({ color: '#07718a', metalness: 1, roughness: .26, envMapIntensity: .8 });
    // wie im Logo: vorne an der Kante hell, nach hinten ins Schwarze
    metall.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOrt=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat q=abs(vOrt.z)/.185;diffuseColor.rgb*=mix(.10,1.,smoothstep(.0,.95,q))*mix(.55,1.1,smoothstep(-.7,.7,vOrt.y+vOrt.x*.3));diffuseColor.rgb*=1.-.92*smoothstep(.925,.95,q);')
        // flacher Blickwinkel: sonst wuerde das Tuerkis grauweiss
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularF90=.06;');
    };
    logo.add(new Mesh(flanke, metall));
    logo.add(new Mesh(tief, new MeshBasicMaterial({ color: '#040304' })));
    logo.add(new Mesh(platte, new MeshPhysicalMaterial({ color: '#1c1a1b', metalness: 0, roughness: .5, envMapIntensity: .8, specularIntensity: .6 })));
    logo.add(new Mesh(fase, new MeshPhysicalMaterial({ color: '#6b5f5c', metalness: 1, roughness: .28, envMapIntensity: .9 })));
    da = 1; startZeit = zeit; naechste = zeit + 2.6; if (opt.bereit) opt.bereit(); if (ruhig || opt.foto) bild(0);
  }).catch(() => { if (opt.fehler) opt.fehler(); });

  const weich = (x) => x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2;
  let zeit = 0, letzte = 0;
  function bild(dt) {
    zeit += dt; u.uZeit.value = 14 + zeit;
    // alle paar Sekunden eine ganze Drehung, dazwischen ruhiges Schweben
    if (da && !extra && !zieh && zeit > naechste && Math.abs(tempo) < .05) extra = { von: zeit, dauer: 3.4 };
    let runde = 0;
    if (extra) { const k = (zeit - extra.von) / extra.dauer; if (k >= 1) { extra = null; naechste = zeit + 3.6; } else runde = weich(k) * Math.PI * 2; }
    if (!zieh) { dreh += tempo * dt; tempo *= Math.exp(-dt * 1.7);
      if (Math.abs(tempo) < .9) { const ziel = Math.round(dreh / (2 * Math.PI)) * 2 * Math.PI; dreh += (ziel - dreh) * (1 - Math.exp(-dt * 2.4)); } }
    const auf = Math.min(1, (zeit - startZeit) / 1.1), rein = ruhig || opt.foto ? 1 : 1 - (1 - auf) ** 4;
    const r = platz.getBoundingClientRect(), c = leinwand.getBoundingClientRect();
    const zb = Math.min(r.width * .93, r.height * (opt.nurLogo ? 1 : 1.16), 500);
    // Wechselt der Platz (z. B. nach dem Eintragen), gleitet das N mit
    const f = ort ? 1 - Math.exp(-dt * 9) : 1;
    ort = ort || { x: 0, y: 0, b: 0 };
    ort.x += (r.left - c.left + r.width / 2 - ort.x) * f; ort.y += (r.top - c.top + r.height / 2 - ort.y) * f; ort.b += (zb - ort.b) * f;
    const b = ort.b;
    const proPx = 2 * kam.position.z * Math.tan(FAKTOR / 2) / hoehe, mx = ort.x, my = ort.y;
    logo.visible = !!da;
    logo.position.set((mx - breite / 2) * proPx, -(my - hoehe / 2) * proPx + Math.sin(zeit * .9) * .018, 0);
    logo.scale.setScalar(b * proPx / 2 * (.82 + .18 * rein));
    const wink = opt.winkel != null ? opt.winkel : .46 + Math.sin(zeit * .55) * .15 + runde + dreh - (1 - rein) * 1.8;
    logo.rotation.set(-.17 + Math.sin(zeit * .43) * .03, wink, 0);
    if (umfeld) { umfeld.position.set((mx - breite / 2) * proPx, -(my - hoehe / 2) * proPx, 0); umfeld.scale.setScalar(b * proPx / 2); umfeld.visible = !!da; deko(zeit, dt, rein, breite / b); }
    const pr = renderer.getPixelRatio();
    u.uSchatten.value.set((mx + b * .03) * pr, (hoehe - my - b * .13) * pr, b * .56 * pr, b * .36 * pr); u.uBreite.value = da * rein ? Math.max(.34, Math.abs(Math.cos(wink))) : .2;
    if (!da) u.uSchatten.value.set(-9999, -9999, 1, 1);
    renderer.clear(); if (!opt.nurLogo) renderer.render(hg, hgKam); renderer.clearDepth(); renderer.render(szene, kam);
  }
  function lauf(t) { const s = t / 1000; bild(Math.min(.05, letzte ? s - letzte : 0)); letzte = s; requestAnimationFrame(lauf); }
  if (opt.foto) window.__bild = bild; else if (ruhig) bild(0); else requestAnimationFrame(lauf);

  // Mit dem Finger drehen
  platz.addEventListener('pointerdown', (e) => { if (!da) return; if (extra) { const k = (zeit - extra.von) / extra.dauer; dreh += weich(k) * Math.PI * 2; extra = null; } zieh = { x: e.clientX, t: e.timeStamp }; tempo = 0; try { platz.setPointerCapture(e.pointerId); } catch { /* egal */ } });
  platz.addEventListener('pointermove', (e) => { if (!zieh) return; const dx = e.clientX - zieh.x, dt = Math.max(1, e.timeStamp - zieh.t); dreh += dx * .011; tempo = tempo * .5 + (dx * .011) / (dt / 1000) * .5; zieh = { x: e.clientX, t: e.timeStamp }; if (ruhig) bild(0); });
  const los = () => { if (!zieh) return; zieh = null; tempo = Math.max(-14, Math.min(14, tempo)); naechste = zeit + 4.5; };
  platz.addEventListener('pointerup', los); platz.addEventListener('pointercancel', los);

  return { drehe() { if (da && !ruhig && !extra) { tempo = 0; extra = { von: zeit, dauer: 2.2 }; } } };
}
