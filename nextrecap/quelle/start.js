import { starte } from './szene.js';
import { deko } from './deko.js';
window.NextRecapSzene = (leinwand, platz, modell, opt) => starte(leinwand, platz, modell, Object.assign(opt || {}, { deko }));
dispatchEvent(new Event('szene-da'));
