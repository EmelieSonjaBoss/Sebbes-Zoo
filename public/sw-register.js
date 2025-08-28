// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/fed24d-the-zoo-EmelieSonjaBoss/sw.js')
      .then((registration) => {

      })
      .catch((registrationError) => {

      });
  });
}
