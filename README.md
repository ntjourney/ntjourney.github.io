# ntjourney.de

Website der NextRound GbR. Jeder Push auf `main` ist sofort live.

- `/` Hauptseite, `/nextround/`, `/nextrecap/`
- `/legal.html` alle Rechtstexte: Allgemein, NextRound, NextRecap
- `rahmen.css` und `sprache.js`: Kopf- und Fußzeile sowie Sprachen für jede Seite.
  Neue Seiten übernehmen denselben Kopf und Fuß. 14 Sprachen, die Rechtstexte
  selbst gibt es auf Deutsch und Englisch.
- Texte der Warteliste: `nextrecap/sprachen.js`
- `/nextrecap/join/?code=XXXXXXXX`: Einladung aus der App, Texte in `nextrecap/join/texte.js`.
  `.well-known/apple-app-site-association` lässt den Link direkt die iPhone-App öffnen,
  `.nojekyll` sorgt dafür, dass GitHub diesen Ordner ausliefert. Beide nicht löschen.

Nicht umbenennen: Die NextRound-App und die Stores verlinken fest auf
`/datenschutz.html`, `/agb.html`, `/nutzungsbedingungen.html`, `/datenloeschung.html`,
`/impressum.html` und die passenden Seiten in `/en/`. Mails der Warteliste
verlinken auf `/datenschutz.html#nextrecap` und `/en/privacy-policy.html#nextrecap`.

Rechtstexte immer auf Deutsch und Englisch ändern.
