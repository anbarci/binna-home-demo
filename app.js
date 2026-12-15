const URUN = {
  vionna: { ad: 'Vionna', 155: ['1.299,99 TL', 'vionna-beyaz-pamuklu-mevsimlik-155-x-215-cm-tek-kisilik-yorgan-p-1143061551'], 195: ['1.499,99 TL', 'vionna-beyaz-pamuklu-mevsimlik-195-x-215-cm-cift-kisilik-yorgan-p-1143061566'] },
  teressa: { ad: 'Teressa', 155: ['999,99 TL', 'teressa-tela-kumas-155-x-215-cm-tek-kisilik-yorgan-p-1143061562'], 195: ['1.299,99 TL', 'teressa-tela-kumas-195-x-215-cm-cift-kisilik-yorgan-p-1143061539'] }
};
const $ = s => document.querySelector(s);
const form = $('#secim');
const sahne = $('#sahne');
const yorgan = $('#yorgan');
const cm = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

function sarkma(yatak, olcu) { return (olcu - yatak) / 2; }
// Kendi kendini sına: 160 yatağa 195 yorgan her yandan 17,5 cm.
console.assert(sarkma(160, 195) === 17.5 && sarkma(180, 155) === -12.5, 'sarkma hesabı');

function guncelle() {
  const yatak = +form.yatak.value, olcu = +form.olcu.value, model = form.model.value;
  const tek = yatak <= 120;
  if (sahne.dataset.yatak !== (tek ? 'tek' : 'cift')) {
    sahne.dataset.yatak = tek ? 'tek' : 'cift';
    $('#yatakResim').src = tek ? 'img/yatak-tek.webp' : 'img/yatak-cift.webp';
  }
  const w = olcu / yatak * 100, s = sarkma(yatak, olcu);
  yorgan.style.setProperty('--w', w + '%');
  yorgan.style.setProperty('--x', (100 - w) / 2 + '%');
  yorgan.style.setProperty('--s', Math.max(s, 0) / olcu * 100 + '%');
  yorgan.classList.toggle('dar', s < 3);
  $('#olcSol').textContent = $('#olcSag').textContent = cm(s) + ' cm';

  const p = $('#sarkma');
  p.classList.toggle('uyar', s < 10);
  if (s >= 10) { $('#sarkmaSayi').textContent = cm(s) + ' cm'; $('#sarkmaMetin').textContent = 'her yandan sarkar'; }
  else if (s >= 0) { $('#sarkmaSayi').textContent = cm(s) + ' cm'; $('#sarkmaMetin').textContent = 'yalnız üstü örter, 195 x 215 daha rahat'; }
  else { $('#sarkmaSayi').textContent = cm(-s) + ' cm kısa'; $('#sarkmaMetin').textContent = 'her yandan yatağı örtmez, 195 x 215 seç'; }
  $('#sahneMetin').textContent = `${yatak} cm yatakta ${olcu} x 215 yorgan`;

  const [fiyat, yol] = URUN[model][olcu];
  const url = 'https://www.trendyol.com/binna-home/' + yol;
  $('#fiyat').textContent = $('#cubukFiyat').textContent = fiyat;
  $('#al').href = $('#cubukAl').href = url;
  $('#cubukAd').textContent = `${URUN[model].ad} ${olcu} x 215`;
}

let elle = false;
form.addEventListener('change', e => {
  if (e.target.name === 'olcu') elle = true;
  if (e.target.name === 'yatak' && !elle) form.olcu.value = +e.target.value <= 120 ? '155' : '195';
  guncelle();
});

document.querySelectorAll('.kim-liste button').forEach(b => b.addEventListener('click', () => {
  form.yatak.value = b.dataset.yatak; form.olcu.value = b.dataset.olcu; form.model.value = b.dataset.model;
  elle = false; guncelle();
  $('#olcu').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));

const menuBtn = $('.menu-ac'), menu = $('#menu');
menuBtn.addEventListener('click', () => {
  const acik = menu.classList.toggle('acik');
  menuBtn.setAttribute('aria-expanded', acik);
  menuBtn.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
  menuBtn.querySelector('img').src = acik ? 'ikon/x.svg' : 'ikon/list.svg';
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('acik'); menuBtn.setAttribute('aria-expanded', false); menuBtn.querySelector('img').src = 'ikon/list.svg'; } });

if ('IntersectionObserver' in window) {
  const cubuk = $('#cubuk');
  new IntersectionObserver(([g]) => cubuk.classList.toggle('gorun', !g.isIntersecting)).observe($('.al'));
  const io = new IntersectionObserver(gs => gs.forEach(g => { if (g.isIntersecting) { g.target.classList.add('gorundu'); io.unobserve(g.target); } }), { threshold: .15 });
  document.querySelectorAll('.urun, .kumas-foto, .kim-liste li, .paket-ic > *').forEach(el => { el.classList.add('belir'); io.observe(el); });
}

guncelle();
