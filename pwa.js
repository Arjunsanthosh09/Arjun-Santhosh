const installButton = document.getElementById('pwa-install');
let installPrompt;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (ios && !standalone) installButton.hidden = false;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); installPrompt = event;
  if (!standalone) installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (installPrompt) {
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null; installButton.hidden = true;
  } else if (ios) {
    alert('Open this site in Safari, tap Share, then Add to Home Screen.');
  }
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; installPrompt = null; });
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(console.error);
}
