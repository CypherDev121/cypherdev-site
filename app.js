document.getElementById('year').textContent = new Date().getFullYear();

function copyConnect() {
  const cmd = document.getElementById('connect-cmd').textContent;
  navigator.clipboard.writeText(cmd).then(() => {
    const btn = document.querySelector('.btn-copy');
    btn.textContent = 'Copié !';
    setTimeout(() => { btn.textContent = 'Copier'; }, 2000);
  });
}
