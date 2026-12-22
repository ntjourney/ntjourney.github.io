// NextRecap: was ums N herumfliegt (Polaroids, Digicam, Flugzeug, Sonnenbrille)
import { Group, Mesh, Shape, ExtrudeGeometry, PlaneGeometry, CylinderGeometry, LatheGeometry, TorusGeometry, SphereGeometry, CanvasTexture, SRGBColorSpace, MeshPhysicalMaterial, MeshBasicMaterial, Vector2, Sprite, SpriteMaterial, AdditiveBlending, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const stoff = (color, mehr) => new MeshPhysicalMaterial(Object.assign({ color, roughness: .4, envMapIntensity: .6 }, mehr));
const rund = (b, h, r) => { const s = new Shape(), x = -b / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + b - r, y); s.absarc(x + b - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + b, y + h - r); s.absarc(x + b - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
const teil = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };

/* ---------- Bilder fuer die Polaroids, selbst gezeichnet ---------- */
function bild(art) {
  const c = document.createElement('canvas'); c.width = c.height = 320; const k = c.getContext('2d');
  const lauf = (f) => { const v = k.createLinearGradient(0, 0, 0, 320); f.forEach((q) => v.addColorStop(q[0], q[1])); k.fillStyle = v; k.fillRect(0, 0, 320, 320); };
  const mensch = (x, y, g, f, arme) => {
    k.fillStyle = k.strokeStyle = f; k.lineCap = 'round'; k.beginPath(); k.arc(x, y, 13 * g, 0, 7); k.fill();
    k.lineWidth = 27 * g; k.beginPath(); k.moveTo(x, y + 32 * g); k.lineTo(x, y + 130 * g); k.stroke();
    k.lineWidth = 8.5 * g; k.beginPath();
    if (arme) { k.moveTo(x - 10 * g, y + 26 * g); k.lineTo(x - 27 * g, y - 22 * g); k.moveTo(x + 10 * g, y + 26 * g); k.lineTo(x + 25 * g, y - 26 * g); } else { k.moveTo(x - 30 * g, y + 26 * g); k.lineTo(x + 30 * g, y + 26 * g); }
    k.stroke();
  };
  if (art === 'strand') {
    lauf([[0, '#36c6e8'], [.42, '#b9f0ee'], [.43, '#0fa5c9'], [.68, '#35cfd6'], [.69, '#ffe3a6'], [1, '#f7c46c']]);
    k.fillStyle = '#fff6c9'; k.beginPath(); k.arc(238, 62, 27, 0, 7); k.fill();
    k.strokeStyle = '#7a4a26'; k.lineWidth = 11; k.lineCap = 'round'; k.beginPath(); k.moveTo(44, 330); k.quadraticCurveTo(48, 190, 84, 98); k.stroke();
    k.strokeStyle = '#12905a'; k.lineWidth = 13; [[-74, -4], [-58, -46], [2, -66], [62, -40], [80, 6], [40, 44]].forEach((q) => { k.beginPath(); k.moveTo(84, 98); k.quadraticCurveTo(84 + q[0] * .5, 98 + q[1] - 22, 84 + q[0], 98 + q[1] + 24); k.stroke(); });
    mensch(168, 178, .95, '#f0357c', true); mensch(220, 184, .9, '#1b3b6f', true); mensch(270, 180, .95, '#ff7a3c', true);
  } else if (art === 'festival') {
    lauf([[0, '#24104f'], [.55, '#8d1f8f'], [1, '#ff4d7e']]);
    k.globalCompositeOperation = 'lighter'; [[60, '#ff5bd0'], [130, '#ffb14a'], [200, '#4ad7ff'], [265, '#ff5b7f']].forEach((q, i) => { k.globalAlpha = .5; k.fillStyle = q[1]; k.beginPath(); k.moveTo(q[0], 34); k.lineTo(q[0] - 74 + i * 14, 250); k.lineTo(q[0] - 14 + i * 26, 250); k.fill(); });
    k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.fillStyle = '#ffffff'; [60, 130, 200, 265].forEach((x) => { k.beginPath(); k.arc(x, 34, 9, 0, 7); k.fill(); });
    [24, 82, 142, 204, 262, 308].forEach((x, i) => mensch(x, 214 + (i % 2) * 16, 1, '#1a0a2e', i % 3 !== 1));
  } else {
    lauf([[0, '#ff9a5a'], [.5, '#ffd08a'], [1, '#ffd08a']]);
    k.fillStyle = '#fff3c4'; k.beginPath(); k.arc(158, 134, 38, 0, 7); k.fill();
    k.fillStyle = '#d8567a'; k.beginPath(); k.moveTo(0, 220); k.lineTo(86, 104); k.lineTo(160, 206); k.lineTo(236, 88); k.lineTo(320, 200); k.lineTo(320, 320); k.lineTo(0, 320); k.fill();
    k.fillStyle = '#7b2a63'; k.beginPath(); k.moveTo(0, 262); k.quadraticCurveTo(160, 206, 320, 268); k.lineTo(320, 320); k.lineTo(0, 320); k.fill();
    mensch(112, 176, .8, '#2a1033', false); mensch(160, 170, .84, '#2a1033', true); mensch(208, 176, .8, '#2a1033', false);
  }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function polaroid(art) {
  const g = new Group();
  const papier = stoff('#ffffff', { emissive: '#ffffff', emissiveIntensity: .16, roughness: .6, envMapIntensity: .5 });
  const geo = new ExtrudeGeometry(rund(.86, 1.04, .03), { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2, curveSegments: 6 });
  teil(g, geo, papier, 0, 0, -.01);
  teil(g, new PlaneGeometry(.73, .73), new MeshBasicMaterial({ map: bild(art), toneMapped: false }), 0, .09, .0185);
  teil(g, new PlaneGeometry(.73, .73), stoff('#2b2529', { roughness: .8 }), 0, .09, -.0185, 0, Math.PI);
  return g;
}

/* ---------- Digicam ---------- */
function digicam() {
  const g = new Group();
  const silber = stoff('#e3e6ec', { metalness: .55, roughness: .3, envMapIntensity: 1.25, emissive: '#ffffff', emissiveIntensity: .05 }), chrom = stoff('#ffffff', { metalness: .9, roughness: .16, envMapIntensity: 1.4 }), dunkel = stoff('#17171c', { roughness: .45 });
  teil(g, new RoundedBoxGeometry(1.12, .68, .27, 6, .085), silber);
  teil(g, new RoundedBoxGeometry(.2, .69, .275, 4, .06), dunkel, -.4, 0, .004);
  const zyl = (r, l, m, z) => teil(g, new CylinderGeometry(r, r, l, 56), m, .13, -.03, z, Math.PI / 2);
  zyl(.265, .08, chrom, .16); zyl(.23, .1, silber, .22); zyl(.19, .1, chrom, .29); zyl(.165, .012, dunkel, .343);
  teil(g, new SphereGeometry(.2, 40, 20, 0, Math.PI * 2, 0, .62), stoff('#1b2a6b', { metalness: .2, roughness: .05, clearcoat: 1, envMapIntensity: 2 }), .13, -.03, .19, Math.PI / 2);
  const blitz = new MeshPhysicalMaterial({ color: '#ffffff', emissive: '#fff6e0', emissiveIntensity: .35, roughness: .2 });
  teil(g, new RoundedBoxGeometry(.19, .1, .03, 3, .014), blitz, .41, .235, .135);
  teil(g, new CylinderGeometry(.075, .075, .05, 36), chrom, -.33, .355, 0);
  teil(g, new RoundedBoxGeometry(.17, .03, .1, 3, .013), dunkel, -.02, .345, 0);
  // Rueckseite: Display
  teil(g, new RoundedBoxGeometry(.66, .48, .02, 3, .009), dunkel, .14, 0, -.133);
  teil(g, new PlaneGeometry(.58, .4), new MeshBasicMaterial({ map: bild('berge'), toneMapped: false }), .14, 0, -.146, 0, Math.PI);
  // Schlaufe
  teil(g, new TubeGeometry(new CatmullRomCurve3([new Vector3(-.56, .2, 0), new Vector3(-.72, .12, .06), new Vector3(-.80, -.25, .1), new Vector3(-.70, -.52, .02), new Vector3(-.62, -.25, -.06), new Vector3(-.56, .16, -.02)]), 50, .017, 8), stoff('#ff2f86', { roughness: .6 }));
  const kk = document.createElement('canvas'); kk.width = kk.height = 64; const x = kk.getContext('2d'), v = x.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(.3, 'rgba(255,246,225,.45)'); v.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = v; x.fillRect(0, 0, 64, 64);
  const schein = new Sprite(new SpriteMaterial({ map: new CanvasTexture(kk), blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); schein.position.set(.41, .235, .2); schein.scale.setScalar(1.5); g.add(schein);
  g.userData.blitz = (w) => { blitz.emissiveIntensity = .35 + w * 4; schein.material.opacity = w * .9; schein.visible = w > .01; };
  return g;
}

/* ---------- Flugzeug, Nase zeigt nach +z ---------- */
function flugzeug() {
  const g = new Group();
  const weiss = stoff('#ffffff', { emissive: '#ffffff', emissiveIntensity: .12, roughness: .28, clearcoat: .7 }), blau = stoff('#08a5c4', { roughness: .3, clearcoat: .6, emissive: '#08a5c4', emissiveIntensity: .12 }), dunkel = stoff('#20232e', { roughness: .2 });
  const p = [[0, -.98], [.035, -.95], [.075, -.75], [.125, -.45], [.145, -.2], [.145, .5], [.135, .68], [.105, .82], [.06, .91], [0, .95]].map((a) => new Vector2(a[0], a[1]));
  teil(g, new LatheGeometry(p, 40), weiss, 0, 0, 0, Math.PI / 2);
  const platte = (punkte, d, mat) => { const s = new Shape(); punkte.forEach((q, i) => i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1])); const e = new ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .012, bevelThickness: .009, bevelSegments: 3 }); e.translate(0, 0, -d / 2); return new Mesh(e, mat); };
  [1, -1].forEach((r) => {
    const f = platte([[.08, .24], [.95, -.22], [.95, -.35], [.08, -.16]].map((q) => [q[0] * r, q[1]]), .018, weiss); f.rotation.x = Math.PI / 2; f.position.y = -.04; f.rotation.y = r * .07; g.add(f);
    const spitze = platte([[0, 0], [.13, 0], [.11, .12], [.05, .12]], .012, blau); spitze.rotation.y = Math.PI / 2; spitze.position.set(.955 * r, .015, -.22); g.add(spitze);
    const h = platte([[.03, -.7], [.36, -.88], [.36, -.96], [.03, -.88]].map((q) => [q[0] * r, q[1]]), .014, weiss); h.rotation.x = Math.PI / 2; h.position.y = .04; g.add(h);
    teil(g, new CylinderGeometry(.068, .055, .24, 28), blau, .38 * r, -.115, .15, Math.PI / 2);
    teil(g, new CylinderGeometry(.054, .054, .008, 28), dunkel, .38 * r, -.115, .27, Math.PI / 2);
    for (let i = 0; i < 9; i++) teil(g, new SphereGeometry(.017, 10, 8), dunkel, .139 * r, .038, -.25 + i * .095);
  });
  const leit = platte([[-.66, .08], [-.88, .40], [-.99, .40], [-.93, .06]], .018, blau); leit.rotation.y = -Math.PI / 2; g.add(leit);
  const glas = teil(g, new SphereGeometry(.082, 24, 14), dunkel, 0, .058, .775); glas.scale.set(1, .52, .9);
  return g;
}

function brille() {
  const g = new Group(), rahmen = stoff('#17141a', { roughness: .2, clearcoat: 1 }), glas = stoff('#ff8a3c', { metalness: .55, roughness: .1, clearcoat: 1, envMapIntensity: 1.3, emissive: '#ff3f7f', emissiveIntensity: .25 });
  [-1, 1].forEach((s) => {
    teil(g, new TorusGeometry(.235, .036, 16, 56), rahmen, .29 * s, 0, 0); teil(g, new CylinderGeometry(.225, .225, .02, 48), glas, .29 * s, 0, 0, Math.PI / 2);
    teil(g, new RoundedBoxGeometry(.035, .05, .72, 3, .015), rahmen, .545 * s, .07, -.35);
  });
  teil(g, new TorusGeometry(.075, .026, 12, 24, Math.PI), rahmen, 0, .02, 0); return g;
}

const FERN = 1.1; // Ausgleich, weil weiter hinten alles kleiner wirkt
export function deko(gruppe) {
  const teile = [];
  const setze = (o, x, y, z, gr, rx, ry, rz, ab) => { const f = z === -1 ? FERN : 1; gruppe.add(o); teile.push({ o, x: x * f, y: y * f, z, gr: gr * f, rx, ry, rz, ab: ab || 0, f, ph: teile.length * 1.9 }); return o; };
  // hinter dem Drehkreis des N, damit nichts hineinragt
  setze(polaroid('strand'), .84, .76, -1, .50, -.1, -.3, -.24);
  const kamera = setze(digicam(), -1.0, -.58, -1, .44, .12, .45, .16);
  setze(polaroid('festival'), -2.1, .42, -.3, .78, -.05, .35, .2, 2.3);
  setze(brille(), 2.05, .62, -.3, .72, .25, -.45, -.18, 2.3);
  setze(polaroid('berge'), 2.45, -.62, .2, .84, -.05, -.35, .14, 2.6);
  const jet = flugzeug(); jet.scale.setScalar(.36); jet.rotation.order = 'YXZ'; gruppe.add(jet);
  const weg = (a, R, z) => { const s = Math.sin(a); z.set(Math.cos(a) * R, .34 - .42 * s, s * (s > 0 ? 1.55 : 2.2)); return z; };
  const hier = new Vector3(), dann = new Vector3();
  return (t, dt, rein, platz) => {
    teile.forEach((k) => {
      k.o.visible = platz >= k.ab;
      const g = (platz - .22) * k.f, x = k.ab ? k.x : Math.max(-g, Math.min(g, k.x)), w = 1 - (1 - rein) * .6;
      k.o.position.set(x * w + Math.sin(t * .4 + k.ph) * .015, k.y * w + Math.sin(t * .8 + k.ph) * .035, k.z);
      k.o.rotation.set(k.rx + Math.sin(t * .55 + k.ph) * .1, k.ry + Math.sin(t * .42 + k.ph) * .32, k.rz + Math.sin(t * .6 + k.ph) * .07);
      k.o.scale.setScalar(k.gr * (.4 + .6 * rein));
    });
    // ab und zu ein kurzer Blitz
    const b = (t + 3) % 7.5; kamera.userData.blitz(b < .5 ? Math.exp(-b * 9) * Math.min(1, b * 40) : 0);
    // das Flugzeug kreist ums N, hinten hoeher, vorne tiefer
    const a = 2.6 - t * .42, R = Math.min(2.7, Math.max(1.5, platz * 1.2));
    weg(a, R, hier); weg(a - .02, R, dann); dann.sub(hier);
    jet.position.copy(hier); jet.rotation.set(-Math.atan2(dann.y, Math.hypot(dann.x, dann.z)), Math.atan2(dann.x, dann.z), -.42);
    jet.scale.setScalar(.36 * rein);
  };
}
