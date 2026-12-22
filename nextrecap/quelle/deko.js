// NextRecap: Konfetti und eine Digicam rund ums N
import { Group, Mesh, BoxGeometry, CylinderGeometry, SphereGeometry, MeshPhysicalMaterial, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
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

const FERN = 1.1; // Ausgleich, weil weiter hinten alles kleiner wirkt
export function deko(gruppe) {
  const teile = [];
  // Alles steht hinter dem Drehkreis des N, damit nichts hineinragt
  const setze = (o, x, y, z, gr, rx, ry, rz, art) => { const f = z === -1 ? FERN : 1; gruppe.add(o); teile.push({ o, x: x * f, y: y * f, z, gr: gr * f, rx, ry, rz, art, f, ph: teile.length * 2.4 }); };
  setze(digicam(), .80, .76, -1, .46, .16, -.38, -.2, 'kamera');
  const farbe = (f) => stoff(f, { emissive: f, emissiveIntensity: .3, roughness: .7, envMapIntensity: .3, specularIntensity: .4 });
  const weiss = farbe('#ffffff'), tuerkis = farbe('#12b9d6'), gelb = farbe('#ffd23f'), beere = farbe('#6d0f45');
  const blatt = new BoxGeometry(.13, .085, .011), punkt = new CylinderGeometry(.04, .04, .013, 32);
  [
    [-.24, .78, weiss, 0], [.20, .70, gelb, 1], [-.56, .90, tuerkis, 0], [-1.02, .24, gelb, 0], [-.95, -.14, weiss, 1], [-1.0, -.52, tuerkis, 0], [-1.12, -.70, beere, 1],
    [1.05, .22, weiss, 0], [1.0, -.12, tuerkis, 1], [.96, -.46, gelb, 0], [1.12, -.70, weiss, 1], [.98, 1.02, tuerkis, 0], [-.98, .82, gelb, 1],
    [1.5, .75, gelb, 0], [1.75, .1, weiss, 0], [1.45, -.62, tuerkis, 1], [2.3, .55, beere, 0], [2.7, .2, weiss, 1], [3.1, .8, tuerkis, 0], [2.2, -.5, gelb, 1], [2.9, -.7, weiss, 0],
    [-1.45, -.35, beere, 0], [-1.6, .85, weiss, 0], [-1.5, .25, tuerkis, 1], [-2.6, -.1, gelb, 0], [-2.2, -.7, weiss, 1], [-3.0, .8, tuerkis, 0], [-3.1, -.6, gelb, 1], [-2.2, .5, weiss, 0]
  ].forEach((d, i) => setze(new Mesh(d[3] ? punkt : blatt, d[2]), d[0], d[1], -1, 1, d[3] ? 1.2 : .3, 0, i * 1.3, 'konfetti'));
  return (t, dt, rein, platz) => {
    const rand = (platz - .28) * FERN, w = 1 - (1 - rein) * .6;
    teile.forEach((k) => {
      const x = k.art === 'kamera' ? Math.min(rand, k.x) : k.x;
      k.o.position.set(x * w + Math.sin(t * .4 + k.ph) * .015, k.y * w + Math.sin(t * .7 + k.ph) * .04, k.z);
      if (k.art === 'kamera') k.o.rotation.set(k.rx + Math.sin(t * .5 + k.ph) * .07, k.ry + Math.sin(t * .3 + k.ph) * .22, k.rz + Math.sin(t * .45 + k.ph) * .06);
      else k.o.rotation.set(k.rx + Math.sin(t * .6 + k.ph) * .7, Math.sin(t * .4 + k.ph * 2) * .8, k.rz + t * .1);
      k.o.scale.setScalar(k.gr * (.4 + .6 * rein));
    });
  };
}
