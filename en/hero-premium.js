(() => {
  const logoName = 'C109D335-EFBE-4BED-9522-CA814AA267DD.png';
  const brevoAction = 'https://d267674d.sibforms.com/serve/MUIFAAyC0gTC_0qYE2iwShTN-IVyex5PdLpZHfyskyvebYuuFpwd21TO-l7_PFyOO4IDr3hIiZCOKecP4wxP1Aai5gY-3hafPNFzaqSv9pdEv5HRPodfdNPPgiGF29UO6NgS-x8murWDGvNmNvJjYlTNtoChoPiCAZu8ZiobX3c4XCVlbuDGy3eDh6c74iyKeIga2ps066KWT5rLVQ==';
  const bindBrevo = () => {
    const form = document.getElementById('early-form'); const email = document.getElementById('early-email'); if (!form || !email || form.dataset.brevoBound) return;
    form.dataset.brevoBound = 'true'; email.name = 'EMAIL'; form.action = brevoAction; form.method = 'POST'; form.target = 'brevo-submit-target'; form.dataset.type = 'subscription';
    [['email_address_check', ''], ['locale', 'en']].forEach(([name, value]) => { const input = document.createElement('input'); input.type = 'hidden'; input.name = name; input.value = value; form.appendChild(input); });
    const frame = document.createElement('iframe'); frame.name = 'brevo-submit-target'; frame.title = 'Brevo signup'; frame.hidden = true; document.body.appendChild(frame);
    form.addEventListener('submit', (event) => { event.preventDefault(); event.stopImmediatePropagation(); if (!email.checkValidity()) { email.reportValidity(); return; } HTMLFormElement.prototype.submit.call(form); const modal = document.getElementById('early-modal'); const success = modal?.querySelector('.early-modal__success'); if (success) success.textContent = 'Check your inbox and confirm your Early Access signup.'; modal?.classList.add('is-success'); }, true);
  };
  const init = () => {
    bindBrevo(); document.querySelectorAll(`img[src="${logoName}"]`).forEach((image) => { image.src = `../${logoName}`; });
    const host = document.getElementById('logo3d'); if (!host || host.dataset.heroReady === 'true') return; host.dataset.heroReady = 'true';
    const style = document.createElement('style'); style.textContent = `#logo3d{position:relative;touch-action:pan-y;cursor:grab}#logo3d canvas{opacity:0;transition:opacity .5s}#logo3d.da canvas{opacity:1}#logo3d img{display:block;width:100%;height:100%;object-fit:contain}`; document.head.appendChild(style);
    const canvas = document.createElement('canvas'); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'NextRound Logo'); host.replaceChildren(canvas);
    // ohne WebGL oder Modell bleibt das bisherige Bild
    const ersatz = () => { const img = document.createElement('img'); img.src = `../${logoName}`; img.alt = 'NextRound Logo'; host.replaceChildren(img); };
    const skript = document.createElement('script'); skript.src = '/nextrecap/szene.js'; skript.onerror = ersatz;
    skript.onload = () => { try { window.NextRecapSzene(canvas, host, '/nextrecap/n.bin', { nurLogo: true, silber: true, ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches, bereit: () => host.classList.add('da'), fehler: ersatz }); } catch (e) { ersatz(); } };
    document.head.appendChild(skript);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
