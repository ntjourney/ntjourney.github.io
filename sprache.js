/* Sprache fuer alle Seiten: Texte, Auswahl unten links, Links zurueck.
   Neue Sprache: Block hier und in nextrecap/sprachen.js ergaenzen, dazu die Mailtexte
   in der Base44-Funktion nextrecapWarteliste. Es wird nichts auf dem Geraet gespeichert,
   die gewaehlte Sprache steht als ?lang=xx in den Links. */
(function () {
  var TEXTE = {
    de: {
      name: 'Deutsch', apps: 'Alle Apps', wahl: 'Sprache',
      seite: 'NT Journey. NextRound und NextRecap.', spruch: 'Erst die Party. Dann der Recap.',
      unter: 'Die Multiplayer-Party-App', iTitel: 'Apple prüft gerade.', iText: 'Unsere App liegt bei Apple zur Prüfung. Wir hoffen, dass sie bald im App Store ist. Auf der Website könnt ihr schon jetzt spielen.', iKnopf: 'Zur Website', zu: 'Schließen',
      alles: 'Alles Rechtliche an einem Ort: allgemein, für NextRound und für NextRecap.',
      rechtliches: 'Rechtliches', allgemein: 'Allgemein', impressum: 'Impressum', datenschutz: 'Datenschutz\u00ADerklärung', nutzung: 'Nutzungs\u00ADbedingungen', agb: 'AGB und Widerruf', loeschen: 'Konto und Daten löschen',
      nur: 'Diesen Text gibt es auf Deutsch und Englisch.'
    },
    en: {
      name: 'English', apps: 'All apps', wahl: 'Language',
      seite: 'NT Journey. NextRound and NextRecap.', spruch: 'First the party. Then the recap.',
      unter: 'The multiplayer party app', iTitel: 'Apple is reviewing.', iText: 'Our app is with Apple for review. We hope it will be in the App Store soon. You can already play on our website.', iKnopf: 'Go to the website', zu: 'Close',
      alles: 'Everything legal in one place: general, for NextRound and for NextRecap.',
      rechtliches: 'Legal', allgemein: 'General', impressum: 'Legal Notice', datenschutz: 'Privacy Policy', nutzung: 'Terms of Use', agb: 'Terms and Conditions', loeschen: 'Delete Account and Data',
      nur: 'This text is available in German and English.'
    },
    fr: {
      name: 'Français', apps: 'Toutes les apps', wahl: 'Langue',
      seite: 'NT Journey. NextRound et NextRecap.', spruch: 'D\'abord la fête. Ensuite le recap.',
      unter: 'L\'app de soirée multijoueur', iTitel: 'Apple vérifie l\'app.', iText: 'Notre app est en cours de vérification chez Apple. Nous espérons qu\'elle sera bientôt sur l\'App Store. Vous pouvez déjà jouer sur notre site.', iKnopf: 'Aller sur le site', zu: 'Fermer',
      alles: 'Toutes les informations légales au même endroit : en général, pour NextRound et pour NextRecap.',
      rechtliches: 'Informations légales', allgemein: 'Général', impressum: 'Mentions légales', datenschutz: 'Politique de confidentialité', nutzung: 'Conditions d\'utilisation', agb: 'Conditions générales', loeschen: 'Supprimer le compte et les données',
      nur: 'Ce texte est disponible en allemand et en anglais.'
    },
    es: {
      name: 'Español', apps: 'Todas las apps', wahl: 'Idioma',
      seite: 'NT Journey. NextRound y NextRecap.', spruch: 'Primero la fiesta. Luego el recap.',
      unter: 'La app de fiesta multijugador', iTitel: 'Apple la está revisando.', iText: 'Apple está revisando nuestra app. Esperamos que llegue pronto al App Store. Ya podéis jugar en nuestra web.', iKnopf: 'Ir a la web', zu: 'Cerrar',
      alles: 'Toda la información legal en un solo lugar: general, de NextRound y de NextRecap.',
      rechtliches: 'Información legal', allgemein: 'General', impressum: 'Aviso legal', datenschutz: 'Política de privacidad', nutzung: 'Condiciones de uso', agb: 'Términos y condiciones', loeschen: 'Eliminar cuenta y datos',
      nur: 'Este texto está disponible en alemán e inglés.'
    },
    it: {
      name: 'Italiano', apps: 'Tutte le app', wahl: 'Lingua',
      seite: 'NT Journey. NextRound e NextRecap.', spruch: 'Prima la festa. Poi il recap.',
      unter: 'L\'app multigiocatore per le feste', iTitel: 'Apple la sta verificando.', iText: 'Apple sta verificando la nostra app. Speriamo che arrivi presto sull\'App Store. Potete già giocare sul nostro sito.', iKnopf: 'Vai al sito', zu: 'Chiudi',
      alles: 'Tutte le informazioni legali in un unico posto: generali, di NextRound e di NextRecap.',
      rechtliches: 'Informazioni legali', allgemein: 'Generale', impressum: 'Note legali', datenschutz: 'Informativa sulla privacy', nutzung: 'Condizioni d\'uso', agb: 'Termini e condizioni', loeschen: 'Elimina account e dati',
      nur: 'Questo testo è disponibile in tedesco e in inglese.'
    },
    pt: {
      name: 'Português', apps: 'Todas as apps', wahl: 'Idioma',
      seite: 'NT Journey. NextRound e NextRecap.', spruch: 'Primeiro a festa. Depois o recap.',
      unter: 'A app de festa multijogador', iTitel: 'A Apple está a rever.', iText: 'A nossa app está em revisão na Apple. Esperamos que chegue em breve à App Store. Já podem jogar no nosso site.', iKnopf: 'Ir para o site', zu: 'Fechar',
      alles: 'Toda a informação legal num só lugar: geral, da NextRound e da NextRecap.',
      rechtliches: 'Informação legal', allgemein: 'Geral', impressum: 'Aviso legal', datenschutz: 'Política de privacidade', nutzung: 'Condições de utilização', agb: 'Termos e condições', loeschen: 'Eliminar conta e dados',
      nur: 'Este texto está disponível em alemão e inglês.'
    },
    nl: {
      name: 'Nederlands', apps: 'Alle apps', wahl: 'Taal',
      seite: 'NT Journey. NextRound en NextRecap.', spruch: 'Eerst het feest. Dan de recap.',
      unter: 'De multiplayer-party-app', iTitel: 'Apple controleert nog.', iText: 'Onze app wordt nu door Apple beoordeeld. We hopen dat hij snel in de App Store staat. Op onze website kunnen jullie nu al spelen.', iKnopf: 'Naar de website', zu: 'Sluiten',
      alles: 'Alle juridische informatie op één plek: algemeen, voor NextRound en voor NextRecap.',
      rechtliches: 'Juridisch', allgemein: 'Algemeen', impressum: 'Bedrijfsgegevens', datenschutz: 'Privacyverklaring', nutzung: 'Gebruiks\u00ADvoorwaarden', agb: 'Algemene voorwaarden', loeschen: 'Account en gegevens verwijderen',
      nur: 'Deze tekst is beschikbaar in het Duits en Engels.'
    },
    pl: {
      name: 'Polski', apps: 'Wszystkie aplikacje', wahl: 'Język',
      seite: 'NT Journey. NextRound i NextRecap.', spruch: 'Najpierw impreza. Potem recap.',
      unter: 'Imprezowa aplikacja dla wielu graczy', iTitel: 'Apple sprawdza aplikację.', iText: 'Apple sprawdza teraz naszą aplikację. Mamy nadzieję, że wkrótce trafi do App Store. Na naszej stronie możecie grać już teraz.', iKnopf: 'Przejdź na stronę', zu: 'Zamknij',
      alles: 'Wszystkie informacje prawne w jednym miejscu: ogólne, dla NextRound i dla NextRecap.',
      rechtliches: 'Informacje prawne', allgemein: 'Ogólne', impressum: 'Dane firmy', datenschutz: 'Polityka prywatności', nutzung: 'Warunki korzystania', agb: 'Regulamin', loeschen: 'Usuń konto i dane',
      nur: 'Ten tekst jest dostępny po niemiecku i angielsku.'
    },
    tr: {
      name: 'Türkçe', apps: 'Tüm uygulamalar', wahl: 'Dil',
      seite: 'NT Journey. NextRound ve NextRecap.', spruch: 'Önce parti. Sonra recap.',
      unter: 'Çok oyunculu parti uygulaması', iTitel: 'Apple inceliyor.', iText: 'Uygulamamız şu anda Apple tarafından inceleniyor. Yakında App Store\'da olmasını umuyoruz. Web sitemizde şimdiden oynayabilirsiniz.', iKnopf: 'Web sitesine git', zu: 'Kapat',
      alles: 'Tüm yasal bilgiler tek yerde: genel, NextRound ve NextRecap.',
      rechtliches: 'Yasal bilgiler', allgemein: 'Genel', impressum: 'Şirket bilgileri', datenschutz: 'Gizlilik politikası', nutzung: 'Kullanım koşulları', agb: 'Şartlar ve koşullar', loeschen: 'Hesabı ve verileri sil',
      nur: 'Bu metin Almanca ve İngilizce olarak mevcuttur.'
    },
    sv: {
      name: 'Svenska', apps: 'Alla appar', wahl: 'Språk',
      seite: 'NT Journey. NextRound och NextRecap.', spruch: 'Först festen. Sedan recapen.',
      unter: 'Partyappen för flera spelare', iTitel: 'Apple granskar appen.', iText: 'Apple granskar just nu vår app. Vi hoppas att den snart finns i App Store. Ni kan redan spela på vår webbplats.', iKnopf: 'Till webbplatsen', zu: 'Stäng',
      alles: 'All juridisk information på ett ställe: allmänt, för NextRound och för NextRecap.',
      rechtliches: 'Juridisk information', allgemein: 'Allmänt', impressum: 'Företags\u00ADuppgifter', datenschutz: 'Integritetspolicy', nutzung: 'Användarvillkor', agb: 'Allmänna villkor', loeschen: 'Radera konto och data',
      nur: 'Den här texten finns på tyska och engelska.'
    },
    da: {
      name: 'Dansk', apps: 'Alle apps', wahl: 'Sprog',
      seite: 'NT Journey. NextRound og NextRecap.', spruch: 'Først festen. Så recappen.',
      unter: 'Festappen for flere spillere', iTitel: 'Apple gennemgår appen.', iText: 'Apple er i gang med at gennemgå vores app. Vi håber, at den snart er i App Store. I kan allerede spille på vores hjemmeside.', iKnopf: 'Til hjemmesiden', zu: 'Luk',
      alles: 'Al juridisk information samlet ét sted: generelt, for NextRound og for NextRecap.',
      rechtliches: 'Juridisk information', allgemein: 'Generelt', impressum: 'Virksomheds\u00ADoplysninger', datenschutz: 'Privatlivspolitik', nutzung: 'Brugsvilkår', agb: 'Handelsbetingelser', loeschen: 'Slet konto og data',
      nur: 'Denne tekst findes på tysk og engelsk.'
    },
    nb: {
      name: 'Norsk', apps: 'Alle apper', wahl: 'Språk',
      seite: 'NT Journey. NextRound og NextRecap.', spruch: 'Først festen. Så recapen.',
      unter: 'Festappen for flere spillere', iTitel: 'Apple går gjennom appen.', iText: 'Apple går nå gjennom appen vår. Vi håper at den snart er i App Store. Dere kan allerede spille på nettsiden vår.', iKnopf: 'Til nettsiden', zu: 'Lukk',
      alles: 'All juridisk informasjon på ett sted: generelt, for NextRound og for NextRecap.',
      rechtliches: 'Juridisk informasjon', allgemein: 'Generelt', impressum: 'Firma\u00ADopplysninger', datenschutz: 'Personvern\u00ADerklæring', nutzung: 'Bruksvilkår', agb: 'Kjøpsvilkår', loeschen: 'Slett konto og data',
      nur: 'Denne teksten finnes på tysk og engelsk.'
    },
    cs: {
      name: 'Čeština', apps: 'Všechny aplikace', wahl: 'Jazyk',
      seite: 'NT Journey. NextRound a NextRecap.', spruch: 'Nejdřív party. Potom recap.',
      unter: 'Party aplikace pro více hráčů', iTitel: 'Apple ji právě kontroluje.', iText: 'Apple právě kontroluje naši aplikaci. Doufáme, že bude brzy v App Storu. Na našem webu můžete hrát už teď.', iKnopf: 'Přejít na web', zu: 'Zavřít',
      alles: 'Všechny právní informace na jednom místě: obecné, pro NextRound a pro NextRecap.',
      rechtliches: 'Právní informace', allgemein: 'Obecné', impressum: 'Údaje o firmě', datenschutz: 'Zásady ochrany osobních údajů', nutzung: 'Podmínky používání', agb: 'Obchodní podmínky', loeschen: 'Smazat účet a data',
      nur: 'Tento text je k dispozici v němčině a angličtině.'
    },
    ro: {
      name: 'Română', apps: 'Toate aplicațiile', wahl: 'Limbă',
      seite: 'NT Journey. NextRound și NextRecap.', spruch: 'Mai întâi petrecerea. Apoi recapul.',
      unter: 'Aplicația de petrecere multiplayer', iTitel: 'Apple o verifică acum.', iText: 'Aplicația noastră este în verificare la Apple. Sperăm să ajungă în curând în App Store. Pe site-ul nostru puteți juca deja.', iKnopf: 'Mergi la site', zu: 'Închide',
      alles: 'Toate informațiile juridice într-un singur loc: generale, pentru NextRound și pentru NextRecap.',
      rechtliches: 'Informații juridice', allgemein: 'General', impressum: 'Datele firmei', datenschutz: 'Politica de confidențialitate', nutzung: 'Condiții de utilizare', agb: 'Termeni și condiții', loeschen: 'Șterge contul și datele',
      nur: 'Acest text este disponibil în germană și engleză.'
    }
  };

  var wurzel = document.documentElement;
  var alle = function (w) { return Array.prototype.slice.call(document.querySelectorAll(w)); };
  // Rechtstexte gibt es als zwei Dateien: data-de und data-en am html-Element
  var de = wurzel.getAttribute('data-de'), en = wurzel.getAttribute('data-en'), festeSprache = wurzel.lang;
  var eigene = {}, danach = null, jetzt = '', gewaehlt = false;

  function passend(code) {
    var k = String(code || '').toLowerCase().split(/[-_]/)[0];
    if (k === 'no' || k === 'nn') k = 'nb';
    return Object.prototype.hasOwnProperty.call(TEXTE, k) ? k : '';
  }

  function mitSprache(adresse) {
    if (!gewaehlt) return adresse;
    var teile = adresse.split('#');
    return teile[0] + '?lang=' + jetzt + (teile[1] ? '#' + teile[1] : '');
  }

  function setze(neu) {
    jetzt = neu;
    var t = TEXTE[neu], e = eigene[neu] || {};
    var text = function (k) { return k in e ? e[k] : t[k]; };
    if (!de) { wurzel.lang = neu; if (wurzel.hasAttribute('data-titel')) document.title = text('seite'); }
    alle('[data-t]').forEach(function (el) { var s = text(el.getAttribute('data-t')); if (s !== undefined) { el.textContent = s; if (de) el.lang = neu; } });
    alle('[data-label]').forEach(function (el) { el.setAttribute('aria-label', text(el.getAttribute('data-label'))); });
    alle('[data-weiter]').forEach(function (el) { el.href = mitSprache(el.getAttribute('data-weiter')); });
    alle('a[data-de]').forEach(function (el) { el.href = mitSprache(el.getAttribute(neu === 'de' ? 'data-de' : 'data-en')); });
    alle('[data-nur]').forEach(function (el) { el.hidden = neu === 'de' || neu === 'en'; });
    alle('.sprache select').forEach(function (el) { el.value = neu; });
    alle('.sprache-name').forEach(function (el) { el.textContent = t.name; });
    if (danach) danach(neu, e);
  }

  function waehle(neu) {
    gewaehlt = true;
    if (de && (neu === 'de') !== (festeSprache === 'de')) { location.href = (neu === 'de' ? de : en) + '?lang=' + neu; return; }
    setze(neu);
    try { var q = new URLSearchParams(location.search); q.set('lang', neu); history.replaceState(null, '', '?' + q + location.hash); } catch (e) { /* egal */ }
  }

  // eigeneTexte: Texte einer einzelnen Seite, nach: laeuft nach jedem Wechsel
  function start(eigeneTexte, nach) {
    eigene = eigeneTexte || {}; danach = nach || null;
    alle('.jahr').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    alle('.sprache select').forEach(function (el) {
      Object.keys(TEXTE).forEach(function (k) { var o = new Option(TEXTE[k].name, k); o.lang = k; el.add(o); });
      el.addEventListener('change', function () { waehle(el.value); });
    });
    // ?lang=fr im Link, sonst die erste Sprache des Browsers, die es hier gibt, sonst Englisch
    var wunsch = passend((/[?&]lang=([a-z]{2})\b/i.exec(location.search) || [])[1]);
    gewaehlt = !!wunsch;
    var liste = [wunsch].concat(Array.prototype.slice.call(navigator.languages || []), navigator.language);
    var neu = liste.map(passend).filter(Boolean)[0] || 'en';
    // Ein Rechtstext bleibt in der Sprache seiner Datei
    if (de && (neu === 'de') !== (festeSprache === 'de')) { neu = festeSprache; gewaehlt = false; }
    setze(neu);
  }

  window.NTSprache = { start: start, jetzt: function () { return jetzt; } };
  if (!wurzel.hasAttribute('data-eigen')) start();
})();
