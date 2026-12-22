// NextRecap: Digicam unten links, Flugzeug oben rechts, beides hinter dem N
import { Group, Mesh, Shape, ExtrudeGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, Vector2, MeshPhysicalMaterial, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const stoff = (color, mehr) => new MeshPhysicalMaterial(Object.assign({ color, roughness: .4, envMapIntensity: .6 }, mehr));
const teil = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };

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
  // Schlaufe
  teil(g, new TubeGeometry(new CatmullRomCurve3([new Vector3(-.56, .2, 0), new Vector3(-.72, .12, .06), new Vector3(-.80, -.25, .1), new Vector3(-.70, -.52, .02), new Vector3(-.62, -.25, -.06), new Vector3(-.56, .16, -.02)]), 50, .017, 8), stoff('#ff2f86', { roughness: .6 }));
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

const FERN = 1.1; // Ausgleich, weil weiter hinten alles kleiner wirkt
export function deko(gruppe) {
  // Alles steht hinter dem Drehkreis des N, damit nichts hineinragt
  const kamera = digicam(), jet = flugzeug(); jet.rotation.order = 'YXZ'; gruppe.add(kamera, jet);
  return (t, dt, rein, platz) => {
    const rand = (platz - .3) * FERN, w = 1 - (1 - rein) * .6, g = .4 + .6 * rein;
    // Ist neben dem N mehr Platz (Tastatur offen, Computer), rueckt die Digicam hoeher und nach aussen, weg vom Schriftzug
    const frei = Math.max(0, Math.min(1, (platz - 1.4) / .3));
    kamera.position.set(Math.max(-rand, -1.08 - .34 * frei) * w, (-.62 + .34 * frei) * w + Math.sin(t * .7) * .035, -1);
    kamera.rotation.set(.12 + Math.sin(t * .5) * .07, .42 + Math.sin(t * .3) * .2, .16 + Math.sin(t * .45) * .06);
    kamera.scale.setScalar(.5 * g);
    // steigt nach rechts oben und gleitet dabei langsam vor und zurueck
    jet.position.set(Math.min(rand, .88) * w + Math.sin(t * .42) * .13, .84 * w + Math.sin(t * .42 + .4) * .075 + Math.sin(t * .9) * .018, -1.15);
    jet.rotation.set(-.30 + Math.cos(t * .42) * .07, 1.12 + Math.sin(t * .31) * .13, -.34 + Math.sin(t * .42 + 1.2) * .16);
    jet.scale.setScalar(.36 * g);
  };
}
