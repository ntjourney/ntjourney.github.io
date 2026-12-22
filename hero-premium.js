(() => {
  const brevoAction = 'https://d267674d.sibforms.com/serve/MUIFAAyC0gTC_0qYE2iwShTN-IVyex5PdLpZHfyskyvebYuuFpwd21TO-l7_PFyOO4IDr3hIiZCOKecP4wxP1Aai5gY-3hafPNFzaqSv9pdEv5HRPodfdNPPgiGF29UO6NgS-x8murWDGvNmNvJjYlTNtoChoPiCAZu8ZiobX3c4XCVlbuDGy3eDh6c74iyKeIga2ps066KWT5rLVQ==';
  const bindBrevo = () => {
    const form = document.getElementById('early-form');
    const email = document.getElementById('early-email');
    if (!form || !email || form.dataset.brevoBound) return;
    form.dataset.brevoBound = 'true';
    email.name = 'EMAIL';
    form.action = brevoAction;
    form.method = 'POST';
    form.target = 'brevo-submit-target';
    form.dataset.type = 'subscription';
    [['email_address_check', ''], ['locale', document.documentElement.lang.startsWith('de') ? 'de' : 'en']].forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden'; input.name = name; input.value = value; form.appendChild(input);
    });
    const frame = document.createElement('iframe');
    frame.name = 'brevo-submit-target'; frame.title = 'Brevo signup'; frame.hidden = true; document.body.appendChild(frame);
    form.addEventListener('submit', (event) => {
      event.preventDefault(); event.stopImmediatePropagation();
      if (!email.checkValidity()) { email.reportValidity(); return; }
      HTMLFormElement.prototype.submit.call(form);
      const modal = document.getElementById('early-modal');
      const success = modal?.querySelector('.early-modal__success');
      if (success) success.textContent = 'Prüfe jetzt dein E-Mail-Postfach und bestätige deine Anmeldung für Early Access.';
      modal?.classList.add('is-success');
    }, true);
  };
  const addLanguageSwitch = () => {
    const footer = document.querySelector('.site-footer'); if (!footer) return;
    const style = document.createElement('style');
    style.textContent = `.site-footer{position:relative}.site-footer .language-switch{position:absolute;top:0;right:0;display:inline-flex;align-items:center;gap:5px;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;font:500 11px 'DM Mono',monospace;letter-spacing:.04em}.site-footer .language-switch a,.site-footer .language-switch span{display:inline;min-width:0;width:auto;height:auto;padding:0;border-radius:0;background:transparent;box-shadow:none;color:rgba(5,5,5,.5);text-decoration:none}.site-footer .language-switch span::after{content:' /'}.site-footer .language-switch .active{background:transparent;box-shadow:none;color:#050505;font-weight:700}`;
    document.head.appendChild(style);
    if (footer.querySelector('.language-switch')) return;
    const languageSwitch = document.createElement('div'); languageSwitch.className = 'language-switch'; languageSwitch.setAttribute('aria-label', 'Sprachauswahl'); languageSwitch.innerHTML = '<span class="active" aria-current="page">DE</span><a href="en/" aria-label="Englische Version">EN</a>'; footer.appendChild(languageSwitch);
  };
  const init = () => {
    bindBrevo(); addLanguageSwitch();
    const host = document.getElementById('logo3d'); if (!host || host.dataset.heroReady === 'true') return; host.dataset.heroReady = 'true';
    const style = document.createElement('style'); style.textContent = `#logo3d{position:relative;touch-action:pan-y;cursor:grab}#logo3d canvas{opacity:0;transition:opacity .5s}#logo3d.da canvas{opacity:1}#logo3d img{display:block;width:100%;height:100%;object-fit:contain}`; document.head.appendChild(style);
    const canvas = document.createElement('canvas'); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'NextRound Logo'); host.replaceChildren(canvas);
    // ohne WebGL oder Modell bleibt das bisherige Bild
    const ersatz = () => { const img = document.createElement('img'); img.src = 'C109D335-EFBE-4BED-9522-CA814AA267DD.png'; img.alt = 'NextRound Logo'; host.replaceChildren(img); };
    const skript = document.createElement('script'); skript.src = '/nextrecap/szene.js'; skript.onerror = ersatz;
    skript.onload = () => { try { window.NextRecapSzene(canvas, host, '/nextrecap/n.bin', { nurLogo: true, silber: true, ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches, bereit: () => host.classList.add('da'), fehler: ersatz }); } catch (e) { ersatz(); } };
    document.head.appendChild(skript);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
