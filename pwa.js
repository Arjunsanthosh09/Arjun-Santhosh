(() => {
 const button = document.getElementById('pwa-install');
 if (!button) return;
 let promptEvent = null;
 const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
 const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
 button.hidden = installed();
 window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent = e; button.hidden = installed(); });
 button.addEventListener('click', async () => {
   if (installed()) return;
   if (promptEvent) {
     const event = promptEvent; promptEvent = null;
     try { await event.prompt(); const choice = await event.userChoice; if (choice.outcome === 'accepted') button.hidden = true; } catch (err) { console.warn(err); }
   } else if (ios) {
     alert('Tap the browser Share button, then Add to Home Screen, then Add. Enable Open as Web App if shown. If this option is missing in Chrome, open the website in Safari.');
   } else { alert('Open your browser menu and choose Install app or Add to Home screen, if available.'); }
 });
 window.addEventListener('appinstalled', () => { button.hidden = true; promptEvent = null; });
 if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(console.error);
})();
