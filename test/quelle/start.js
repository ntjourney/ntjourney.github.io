// NextRound-Startseite (Test): das N aus der NextRecap-Szene, dazu Becher und Konfetti in den NextRound-Farben
import { Group, Mesh, LatheGeometry, TorusGeometry, BoxGeometry, CylinderGeometry, MeshPhysicalMaterial, MeshStandardMaterial, Vector2, BackSide } from 'three';
import { starte, WELLEN } from '../../nextrecap/quelle/szene.js';

function tausche(s, von, nach) { if (!s.includes(von)) throw new Error('Shader: ' + von.slice(0, 40)); return s.replace(von, nach); }
// oben Tuerkis, unten das dunklere Blau
let wellen = WELLEN.replace(/vec3 c=mix\(vec3\(\.998[\s\S]*?smoothstep\(\.70,1\.,t\)\);/, `
  vec3 c=mix(vec3(.080,.915,1.),vec3(.015,.860,.985),smoothstep(0.,.30,t));
  c=mix(c,vec3(.005,.745,.930),smoothstep(.24,.55,t));
  return mix(c,vec3(.000,.570,.850),smoothstep(.55,1.,t));`);
wellen = tausche(wellen, 'mix(.52,.86,quer)*(uv.x-.5)+mix(.56,.26,quer)*(.5-uv.y)', 'mix(.18,.22,quer)*(uv.x-.5)+mix(.86,.80,quer)*(.5-uv.y)');
wellen = tausche(wellen, 'vec3(.22,.85,.38)', 'vec3(.9,.55,.35)');
wellen = tausche(wellen, 'vec3(.86,.55,.80)', 'vec3(.80,.93,.97)');
wellen = tausche(wellen, 'vec3(.62,.30,.42)', 'vec3(.05,.42,.62)');

function becher() {
  const g = new Group();
  const rot = new MeshPhysicalMaterial({ color: '#f0123f', roughness: .26, clearcoat: .8, clearcoatRoughness: .15, envMapIntensity: .55 });
  const weiss = new MeshPhysicalMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .12, roughness: .3, envMapIntensity: .7 });
  const innen = new MeshStandardMaterial({ color: '#ffd9e8', emissive: '#ffb3d2', emissiveIntensity: .22, roughness: .6, side: BackSide, envMapIntensity: .5 });
  // Profil mit den Rillen eines Partybechers
  const p = [[0, 0], [.36, 0], [.385, .025], [.41, .2], [.425, .21], [.455, .52], [.475, .53], [.51, .84], [.53, .85], [.565, 1.2]].map((a) => new Vector2(a[0], a[1]));
  g.add(new Mesh(new LatheGeometry(p, 72), rot));
  g.add(new Mesh(new LatheGeometry([new Vector2(0, .03), new Vector2(.35, .03), new Vector2(.55, 1.2)], 72), innen));
  const rand = new Mesh(new TorusGeometry(.565, .034, 18, 90), weiss); rand.rotation.x = Math.PI / 2; rand.position.y = 1.2; g.add(rand);
  g.children.forEach((m) => { m.position.y -= .6; });
  const h = new Group(); h.add(g); return h;
}

const FERN = 1.1; // Ausgleich, weil weiter hinten alles kleiner wirkt
function deko(gruppe) {
  const teile = [];
  // x, y, z, Groesse, Neigung (x, z), nur wenn neben dem N so viel Platz ist
  // Das N dreht sich um die eigene Achse: alles steht deshalb hinter seinem Drehkreis, nie darin
  [[.78, .77, -1, .46, .62, -.42], [-1.04, -.64, -1, .46, .60, .62], [2.35, -.62, .5, .95, .55, .5, 2.6], [-2.15, .60, -.5, .62, .7, .35, 2.4]].forEach((d, i) => {
    const b = becher(), f = d[2] === -1 ? FERN : 1; b.scale.setScalar(d[3] * f); gruppe.add(b);
    teile.push({ o: b, x: d[0] * f, y: d[1] * f, z: d[2], rx: d[4], rz: d[5], hub: .035, art: 'becher', ph: i * 1.9, ab: d[6] || 0, gr: d[3] * f, f });
  });
  const stoff = (f) => new MeshPhysicalMaterial({ color: f, emissive: f, emissiveIntensity: .3, roughness: .7, envMapIntensity: .3, specularIntensity: .4 });
  const pink = stoff('#ff1fc0'), navy = stoff('#04305c'), weiss = stoff('#ffffff');
  const blatt = new BoxGeometry(.15, .1, .012), punkt = new CylinderGeometry(.045, .045, .014, 32);
  [
    [-.22, .74, .1, pink, 0], [.20, .68, -.2, weiss, 0], [-.52, .86, -.4, navy, 1], [-.98, .22, .15, pink, 0], [-.92, -.14, -.2, navy, 1],
    [1.0, .20, .1, navy, 0], [.98, -.12, .05, pink, 1], [.93, -.44, .2, pink, 0], [.70, -.74, -.1, navy, 1], [.12, -.78, .2, navy, 0], [-.28, -.80, 0, pink, 1],
    [1.5, .75, 0, pink, 0], [1.75, .1, -.4, weiss, 0], [1.45, -.62, .2, navy, 0], [2.3, .55, -.6, navy, 1], [2.7, .2, .1, pink, 0], [3.1, .8, -.4, weiss, 1],
    [-1.45, -.35, 0, weiss, 0], [-1.6, .85, -.2, navy, 0], [-1.5, .25, .2, pink, 1], [-2.6, -.1, -.3, pink, 0], [-2.2, -.7, .2, navy, 0], [-3.0, .8, -.1, pink, 1], [-3.1, -.6, -.4, weiss, 0]
  ].forEach((d, i) => {
    const m = new Mesh(d[4] ? punkt : blatt, d[3]); gruppe.add(m);
    const nah = Math.abs(d[0]) < 1.2, f = nah ? FERN : 1;
    teile.push({ o: m, x: d[0] * f, y: d[1] * f, z: nah ? -1.05 : d[2], rx: d[4] ? 1.2 : .3, rz: i * 1.3, hub: .05, art: 'konfetti', ph: i * 2.4, ab: 0, gr: f, f });
  });
  return (t, dt, rein, platz) => {
    teile.forEach((k) => {
      k.o.visible = platz >= k.ab;
      const s = k.ph, grenze = (platz - .2) * k.f, x = k.art === 'becher' && !k.ab ? Math.max(-grenze, Math.min(grenze, k.x)) : k.x, weg = 1 - (1 - rein) * .6;
      k.o.position.set(x * weg + Math.sin(t * .4 + s) * .015, k.y * weg + Math.sin(t * .8 + s) * k.hub, k.z);
      if (k.art === 'becher') k.o.rotation.set(k.rx + Math.sin(t * .5 + s) * .08, t * .12, k.rz + Math.sin(t * .6 + s) * .07);
      else k.o.rotation.set(k.rx + Math.sin(t * .7 + s) * .7, Math.sin(t * .45 + s * 2) * .8, k.rz + t * .12);
      k.o.scale.setScalar(k.gr * (.4 + .6 * rein));
    });
  };
}

window.NextRoundSzene = (leinwand, platz, modell, opt) => starte(leinwand, platz, modell, Object.assign(opt || {}, { wellen, deko }));
