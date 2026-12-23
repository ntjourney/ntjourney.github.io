# NextRecap-Seite: Quellen
- `szene.js`: Wellen-Hintergrund und 3D-N (three.js). Bauen: `npm i three@0.188.0 esbuild && npx esbuild start.js --bundle --minify --format=iife --target=es2020 --outfile=../szene.js`
- `NextRecap_N.blend`: 3D-Modell. `pfad.py` erzeugt die Kontur, `modell.py` baut daraus in Blender das Modell `n.bin`.
- `deko.js`: Digicam und Flugzeug hinter dem N, wird ueber `start.js` mitgebaut.
- `/nextround`: Quelle `nextround/quelle/start.js`, baut nach `nextround/szene.js`, nutzt `szene.js` von hier.
