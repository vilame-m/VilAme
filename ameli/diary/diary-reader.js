if (sessionStorage.getItem('ameli-diary-unlocked') !== 'yes') location.replace('index.html');
const content = document.getElementById('diary-content');
const count = document.getElementById('diary-page-number');
const prev = document.getElementById('diary-prev');
const next = document.getElementById('diary-next');
let entries = [];
let current = 0;
const weatherLabels = { sunny: ['晴れ', '☀️'], cloudy: ['曇り', '☁️'], rainy: ['雨', '🌧️'], snowy: ['雪', '❄️'], none: ['', ''] };
function render() {
  const entry = entries[current];
  if (!entry) return;
  const page = document.querySelector('.diary-page');
  page.classList.remove('turning');
  void page.offsetWidth;
  page.classList.add('turning');
  content.replaceChildren();
  (entry.paragraphs || []).forEach((text) => { const p = document.createElement('p'); p.textContent = text; content.append(p); });
  const weather = weatherLabels[entry.weather] || weatherLabels.none;
  const weatherEl = document.querySelector('.diary-weather');
  weatherEl.textContent = weather[1];
  weatherEl.setAttribute('aria-label', weather[0]);
  const art = document.getElementById('diary-art');
  art.replaceChildren();
  if (entry.image) {
    const tape = document.createElement('div'); tape.className = 'taped-art';
    const img = document.createElement('img'); img.src = `../../${entry.image}`; img.alt = '日記に貼られたイラスト';
    tape.append(img); art.append(tape);
  }
  count.textContent = `${current + 1} / ${entries.length}`;
  prev.disabled = current === 0;
  next.disabled = current === entries.length - 1;
  window.setTimeout(() => page.classList.remove('turning'), 450);
}
prev.addEventListener('click', () => { if (current > 0) { current--; render(); } });
next.addEventListener('click', () => { if (current < entries.length - 1) { current++; render(); } });
fetch('../../data/diary.json').then((response) => { if (!response.ok) throw new Error('Diary data not found'); return response.json(); }).then((data) => {
  entries = Array.isArray(data.entries) ? data.entries : [];
  if (!entries.length) { content.textContent = '日記はまだありません。'; count.textContent = '0 / 0'; prev.disabled = next.disabled = true; return; }
  render();
}).catch(() => { content.textContent = '日記を読み込めませんでした。'; count.textContent = '— / —'; });
