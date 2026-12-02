// Click any project or art image to view it larger; click again or press Esc to close.
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
document.querySelectorAll('.grid figure img, .art figure img, .story figure img').forEach(img => {
  img.parentElement.addEventListener('click', () => {
    lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open');
  });
});
const close = () => lb.classList.remove('open');
lb.addEventListener('click', close);
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
