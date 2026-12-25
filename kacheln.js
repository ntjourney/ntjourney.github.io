/* Startseite: bewegte Wellen in den zwei Kacheln. Gleiche Formel wie in nextrecap/quelle/szene.js, nur ohne three.js.
   Ohne WebGL oder bei „Bewegung reduzieren“ bleibt das Bild aus home.css stehen. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const BILD_MS = 1000 / 30, START = 14, TEMPO = 2.2;

  const FARBEN = {
    round: {
      lauf: `vec3 c=mix(vec3(.080,.915,1.),vec3(.015,.860,.985),smoothstep(0.,.30,t));
        c=mix(c,vec3(.005,.745,.930),smoothstep(.24,.55,t));
        return mix(c,vec3(.000,.570,.850),smoothstep(.55,1.,t));`,
      t0: '.22*(uv.x-.5)+.80*(.5-uv.y)', schatten: 'vec3(.9,.55,.35)', unten: 'vec3(.80,.93,.97)'
    },
    recap: {
      lauf: `vec3 c=mix(vec3(.998,.490,.314),vec3(.995,.390,.315),smoothstep(0.,.30,t));
        c=mix(c,vec3(.975,.262,.372),smoothstep(.24,.52,t));
        c=mix(c,vec3(.972,.130,.440),smoothstep(.46,.74,t));
        return mix(c,vec3(.880,.085,.520),smoothstep(.70,1.,t));`,
      t0: '.86*(uv.x-.5)+.26*(.5-uv.y)', schatten: 'vec3(.22,.85,.38)', unten: 'vec3(.86,.55,.80)'
    }
  };

  // uGanz ist die Flaeche im Seitenverhaeltnis des Bildes, die Kachel zeigt die Mitte davon (wie background-size: cover)
  const shader = (f) => `
precision highp float;
uniform vec2 uGroesse, uGanz; uniform float uZeit;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 lauf(float t){ t=clamp(t,0.,1.); ${f.lauf} }
void welle(inout vec3 col, vec2 p, vec2 mitte, float winkel, float a, float k, float ph, float v, float schub, float ton, float t0){
  float t=uZeit*v, c=cos(winkel), s=sin(winkel);
  vec2 q=p-mitte; float x=c*q.x+s*q.y, y=-s*q.x+c*q.y;
  float kurve=a*sin(k*x+ph+t)+a*.38*sin(k*1.83*x+ph*2.1-t*.71)+a*.35*sin(t*.53+ph);
  float ab=a*k*cos(k*x+ph+t)+a*.38*k*1.83*cos(k*1.83*x+ph*2.1-t*.71);
  float d=(kurve-y)/sqrt(1.+ab*ab);
  float aussen=max(-d,0.);
  col*=1.-.105*${f.schatten}*exp(-aussen*aussen/.0045)*step(d,0.);
  vec3 g=lauf(t0+schub);
  float innen=max(d,0.);
  g*=1.+ton*exp(-innen/.17);
  g+=vec3(.055,.045,.04)*exp(-innen/.012);
  float px=.9/uGanz.y;
  col=mix(col,g,smoothstep(-px,px,d));
}
void main(){
  vec2 uv=(gl_FragCoord.xy-uGroesse*.5)/uGanz+.5;
  vec2 p=vec2((uv.x-.5)*1.25,uv.y);
  float t0=.47+${f.t0};
  vec3 col=lauf(t0-.05);
  welle(col,p,vec2(.12,.84),.95,.075,4.2,.6,.21,.13,-.07,t0);
  welle(col,p,vec2(-.02,.66),.50,.070,4.6,2.4,-.18,.03,.09,t0);
  welle(col,p,vec2(.05,.47),.78,.080,3.9,4.1,.23,.12,-.08,t0);
  welle(col,p,vec2(.0,.28),-.32,.060,4.8,1.1,-.20,.07,.08,t0);
  welle(col,p,vec2(.03,.12),.42,.050,5.0,3.0,.19,.20,-.09,t0);
  col*=mix(vec3(1.),${f.unten},smoothstep(.36,.02,uv.y)*.6);
  col+=(h12(gl_FragCoord.xy)-.5)/170.;
  gl_FragColor=vec4(col,1.);
}`;

  function flaeche(kachel, farben) {
    const leinwand = document.createElement('canvas');
    leinwand.className = 'wellen';
    leinwand.setAttribute('aria-hidden', 'true');
    const gl = leinwand.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl) return null;

    const programm = gl.createProgram();
    for (const [art, text] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, shader(farben)]]) {
      const teil = gl.createShader(art);
      gl.shaderSource(teil, text);
      gl.compileShader(teil);
      gl.attachShader(programm, teil);
    }
    gl.linkProgram(programm);
    if (!gl.getProgramParameter(programm, gl.LINK_STATUS)) return null;
    gl.useProgram(programm);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(programm, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (name) => gl.getUniformLocation(programm, name);
    const uGroesse = u('uGroesse'), uGanz = u('uGanz'), uZeit = u('uZeit');

    const ich = { kachel, sichtbar: false, kaputt: false };
    ich.messen = () => {
      const dichte = Math.min(devicePixelRatio || 1, 2);
      const b = Math.round(kachel.clientWidth * dichte), h = Math.round(kachel.clientHeight * dichte);
      if (!b || !h || (leinwand.width === b && leinwand.height === h)) return;
      leinwand.width = b;
      leinwand.height = h;
      const mass = Math.max(b / 1200, h / 640);
      gl.viewport(0, 0, b, h);
      gl.uniform2f(uGroesse, b, h);
      gl.uniform2f(uGanz, 1200 * mass, 640 * mass);
    };
    ich.malen = (zeit) => {
      gl.uniform1f(uZeit, zeit);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    // Nimmt das Handy die Grafik weg, scheint wieder das Bild durch
    leinwand.addEventListener('webglcontextlost', () => { ich.kaputt = true; leinwand.remove(); });
    ich.messen();
    ich.malen(START);
    kachel.prepend(leinwand);
    return ich;
  }

  let flaechen = null, lauf = 0, letztes = 0, zeit = START;

  function bild(jetzt) {
    lauf = requestAnimationFrame(bild);
    const dt = jetzt - letztes;
    if (dt < BILD_MS - 4) return;
    letztes = jetzt;
    zeit += Math.min(dt, 100) / 1000 * TEMPO;
    for (const f of flaechen) if (f.sichtbar && !f.kaputt) f.malen(zeit);
  }

  function pruefen() {
    const an = !ruhig.matches && !document.hidden;
    if (an && !flaechen) {
      flaechen = [...document.querySelectorAll('.app')]
        .map((kachel) => flaeche(kachel, kachel.classList.contains('recap-app') ? FARBEN.recap : FARBEN.round))
        .filter(Boolean);
      const blick = new IntersectionObserver((liste) => {
        for (const e of liste) flaechen.find((f) => f.kachel === e.target).sichtbar = e.isIntersecting;
        pruefen();
      });
      const mass = new ResizeObserver(() => flaechen.forEach((f) => { f.messen(); f.malen(zeit); }));
      for (const f of flaechen) { blick.observe(f.kachel); mass.observe(f.kachel); }
    }
    const los = an && flaechen.some((f) => f.sichtbar && !f.kaputt);
    if (los && !lauf) lauf = requestAnimationFrame(bild);
    if (!los && lauf) { cancelAnimationFrame(lauf); lauf = 0; }
  }

  ruhig.addEventListener('change', pruefen);
  document.addEventListener('visibilitychange', pruefen);
  pruefen();
})();
