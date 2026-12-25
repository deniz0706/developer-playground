
const baslaButonu = document.querySelector('.btn');

baslaButonu.addEventListener('click', () => {
  alert('Modern projemize hoş geldin! 🚀');
});

const kartlar = document.querySelectorAll('.card');

kartlar.forEach((kart) => {
  kart.addEventListener('click', () => {
    kart.style.border = '2px solid #6366f1';
  });
});

