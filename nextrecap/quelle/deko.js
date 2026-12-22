// NextRecap: Digicam, Sonnenbrille und kleine Play-Zeichen, Herzen und Punkte rund ums N
import { Group, Mesh, Shape, ExtrudeGeometry, CylinderGeometry, SphereGeometry, MeshPhysicalMaterial, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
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

/* ---------- Sonnenbrille ---------- */
function glasform(s) {   // leicht trapezfoermig, aussen oben hochgezogen (s = Seite)
  const f = new Shape(), p = [[-.235, .15], [.265, .19], [.225, -.12], [.09, -.2], [-.11, -.19], [-.2, -.07]].map((q) => [q[0] * s, q[1]]);
  const m = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  p.forEach((q, i) => { const v = p[(i + 5) % 6], n = p[(i + 1) % 6], a = m(q, v, .38), b = m(q, n, .38); if (i) f.lineTo(...a); else f.moveTo(...a); f.quadraticCurveTo(q[0], q[1], ...b); });
  f.closePath(); return f;
}
function brille() {
  const g = new Group();
  const rahmen = stoff('#ffd23f', { emissive: '#ffb800', emissiveIntensity: .22, roughness: .25, clearcoat: .8 }), glas = stoff('#0a7f9c', { metalness: .6, roughness: .08, clearcoat: 1, envMapIntensity: 1.9, emissive: '#0aa5c4', emissiveIntensity: .22 });
  [-1, 1].forEach((s) => {
    const x = .31 * s, aussen = glasform(s);
    const r = new Mesh(new ExtrudeGeometry(aussen, { depth: .035, bevelEnabled: true, bevelSize: .045, bevelThickness: .022, bevelSegments: 5, curveSegments: 14 }), rahmen); r.position.set(x, 0, -.02); g.add(r);
    const l = new Mesh(new ExtrudeGeometry(aussen, { depth: .012, bevelEnabled: true, bevelSize: .004, bevelThickness: .012, bevelSegments: 3, curveSegments: 14 }), glas); l.scale.set(.93, .92, 1); l.position.set(x, 0, .034); g.add(l);
    teil(g, new RoundedBoxGeometry(.04, .075, .78, 4, .018), rahmen, .585 * s, .13, -.38, .04);
    teil(g, new RoundedBoxGeometry(.04, .075, .24, 4, .018), rahmen, .585 * s, .06, -.84, -.62);
  });
  teil(g, new RoundedBoxGeometry(.17, .055, .06, 4, .024), rahmen, 0, .1, .005);
  const h = new Group(); g.position.z = .2; h.add(g); return h;
}

const FERN = 1.1; // Ausgleich, weil weiter hinten alles kleiner wirkt
export function deko(gruppe) {
  const teile = [];
  // Alles steht hinter dem Drehkreis des N, damit nichts hineinragt
  const setze = (o, x, y, z, gr, rx, ry, rz, art) => { const f = z === -1 ? FERN : 1; gruppe.add(o); teile.push({ o, x: x * f, y: y * f, z, gr: gr * f, rx, ry, rz, art, f, ph: teile.length * 2.4 }); };
  setze(digicam(), .80, .76, -1, .46, .16, -.38, -.2, 'kamera');
  setze(brille(), -1.0, -.60, -1, .50, .16, .42, .2, 'brille');
  const farbe = (f) => stoff(f, { emissive: f, emissiveIntensity: .3, roughness: .7, envMapIntensity: .3, specularIntensity: .4 });
  const weiss = farbe('#ffffff'), tuerkis = farbe('#12b9d6'), gelb = farbe('#ffd23f'), beere = farbe('#6d0f45');
  const flach = (f) => { const g = new ExtrudeGeometry(f, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .006, bevelSegments: 3, curveSegments: 12 }); g.center(); return g; };
  const dreieck = new Shape(); dreieck.moveTo(-.04, .058); dreieck.quadraticCurveTo(-.052, .066, -.052, .05); dreieck.lineTo(-.052, -.05); dreieck.quadraticCurveTo(-.052, -.066, -.04, -.058); dreieck.lineTo(.052, -.008); dreieck.quadraticCurveTo(.064, 0, .052, .008); dreieck.closePath();
  const herz = new Shape(); herz.moveTo(0, -.062); herz.bezierCurveTo(-.03, -.036, -.072, -.006, -.066, .03); herz.bezierCurveTo(-.06, .064, -.014, .066, 0, .034); herz.bezierCurveTo(.014, .066, .06, .064, .066, .03); herz.bezierCurveTo(.072, -.006, .03, -.036, 0, -.062);
  const formen = [flach(dreieck), new CylinderGeometry(.032, .032, .013, 32), flach(herz)];
  [
    [-.24, .78, weiss, 0], [.20, .70, gelb, 1], [-.56, .92, tuerkis, 2], [-1.04, .26, weiss, 2], [-.94, -.12, tuerkis, 0],
    [1.05, .22, gelb, 0], [1.02, -.12, weiss, 1], [.96, -.46, weiss, 2], [1.12, -.72, tuerkis, 0], [-1.0, .84, gelb, 1],
    [1.5, .75, gelb, 0], [1.75, .1, weiss, 2], [1.5, -.45, tuerkis, 1], [2.3, .55, beere, 0], [2.7, .2, weiss, 1], [3.1, .8, tuerkis, 0], [2.2, -.5, gelb, 1], [2.9, -.7, weiss, 0],
    [-1.6, -.1, beere, 2], [-1.6, .85, weiss, 0], [-1.5, .35, tuerkis, 1], [-2.6, -.1, gelb, 0], [-2.2, -.7, weiss, 1], [-3.0, .8, tuerkis, 0], [-3.1, -.6, gelb, 1], [-2.2, .5, weiss, 2]
  ].forEach((d, i) => setze(new Mesh(formen[d[3]], d[2]), d[0], d[1], -1, d[3] === 1 ? 1 : 1.15, d[3] === 1 ? 1.2 : 0, 0, Math.sin(i * 2.1) * (d[3] ? .35 : .12), 'konfetti'));
  return (t, dt, rein, platz) => {
    const rand = (platz - .28) * FERN, w = 1 - (1 - rein) * .6;
    teile.forEach((k) => {
      const x = k.art === 'konfetti' ? k.x : Math.max(-rand, Math.min(rand, k.x));
      k.o.position.set(x * w + Math.sin(t * .4 + k.ph) * .015, k.y * w + Math.sin(t * .7 + k.ph) * .04, k.z);
      if (k.art !== 'konfetti') k.o.rotation.set(k.rx + Math.sin(t * .5 + k.ph) * .07, k.ry + Math.sin(t * .3 + k.ph) * .22, k.rz + Math.sin(t * .45 + k.ph) * .06);
      else k.o.rotation.set(k.rx + Math.sin(t * .6 + k.ph) * .4, Math.sin(t * .4 + k.ph * 2) * .6, k.rz + Math.sin(t * .35 + k.ph) * .1);
      k.o.scale.setScalar(k.gr * (.4 + .6 * rein));
    });
  };
}
