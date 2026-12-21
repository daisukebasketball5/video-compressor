const screens = ['dashboard', 'compress-screen', 'convert-screen'];

function show(id) {
  for (const s of screens) {
    document.getElementById(s).hidden = (s !== id);
  }
}

document.getElementById('compress').addEventListener('click', () => show('compress-screen'));
document.getElementById('convert').addEventListener('click', () => show('convert-screen'));

for (const btn of document.querySelectorAll('.back')) {
  btn.addEventListener('click', () => show('dashboard'));
}

document.getElementById('select-compress').addEventListener('click', async () => {
  const filePath = await window.api.selectVideo();
  if (filePath) {
    document.getElementById('compress-file').textContent = filePath;
  }
});
