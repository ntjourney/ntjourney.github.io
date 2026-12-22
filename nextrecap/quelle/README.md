# NextRecap-Seite: Quellen
- `szene.js`: Wellen-Hintergrund und 3D-N (three.js). Bauen: `npm i three@0.188.0 esbuild && npx esbuild start.js --bundle --minify --format=iife --target=es2020 --outfile=../szene.js`
- `NextRecap_N.blend`: 3D-Modell. `pfad.py` erzeugt die Kontur, `modell.py` baut daraus in Blender das Modell `n.bin`.
- `deko.js` + `start-test.js`: Digicam, Sonnenbrille, Play-Zeichen und Herzen fuer `/nextrecap/test`. Bauen wie oben mit `start-test.js` nach `../test/szene.js`.
- `/test` (NextRound): Quelle `test/quelle/start.js`, baut nach `test/szene.js`, nutzt `szene.js` von hier.
