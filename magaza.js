const TY = 'https://www.trendyol.com/binna-home/';
const MAGAZA = 'https://www.trendyol.com/magaza/profil/binna-home-m-1267511';
// shortcut: Trendyol fiyatı elle yazıldı; WooCommerce'te satıcı API'siyle günde birkaç kez çekilecek
const TY_GUNCEL = '17 Aralık 14.00';
const MODEL = {
  vionna: { ad: 'Vionna', kumas: 'Pamuklu', kisa: 'pamuklu dış kumaş', img: 'img/vionna.webp', galeri: ['img/vionna.webp', 'img/kumas.webp', 'img/paket.webp'] },
  teressa: { ad: 'Teressa', kumas: 'Tela', kisa: 'tela dış kumaş', img: 'img/teressa-tek.webp', galeri: ['img/teressa-tek.webp', 'img/teressa.webp', 'img/kumas.webp', 'img/paket.webp'] }
};
const URUNLER = {
  'vionna-155': { model: 'vionna', olcu: 155, fiyat: 116990, ty: 129999, yol: 'vionna-beyaz-pamuklu-mevsimlik-155-x-215-cm-tek-kisilik-yorgan-p-1143061551' },
  'vionna-195': { model: 'vionna', olcu: 195, fiyat: 134990, ty: 149999, yol: 'vionna-beyaz-pamuklu-mevsimlik-195-x-215-cm-cift-kisilik-yorgan-p-1143061566' },
  'teressa-155': { model: 'teressa', olcu: 155, fiyat: 89990, ty: 99999, yol: 'teressa-tela-kumas-155-x-215-cm-tek-kisilik-yorgan-p-1143061562' },
  'teressa-195': { model: 'teressa', olcu: 195, fiyat: 116990, ty: 129999, yol: 'teressa-tela-kumas-195-x-215-cm-cift-kisilik-yorgan-p-1143061539' }
};
const KARGO_ESIK = 35000, KARGO = 6990;

const $ = (s, k = document) => k.querySelector(s);
const tl = k => (k / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
const urunAd = id => { const u = URUNLER[id]; return `${MODEL[u.model].ad} ${u.olcu === 155 ? 'tek' : 'çift'} kişilik ${u.olcu} x 215`; };
const tyUrl = id => TY + URUNLER[id].yol;
const kac = s => s.reduce((t, x) => t + x.adet, 0);

const sepet = {
  al: () => { try { return (JSON.parse(localStorage.getItem('binna-sepet')) || []).filter(x => URUNLER[x.id]); } catch { return []; } },
  yaz: s => { localStorage.setItem('binna-sepet', JSON.stringify(s)); rozet(); },
  ekle(id, adet = 1) { const s = sepet.al(); const v = s.find(x => x.id === id); v ? v.adet = Math.min(v.adet + adet, 9) : s.push({ id, adet }); sepet.yaz(s); },
  degis(id, adet) { sepet.yaz(sepet.al().map(x => x.id === id ? { ...x, adet } : x).filter(x => x.adet > 0)); },
  toplam(s = sepet.al()) {
    const ara = s.reduce((t, x) => t + URUNLER[x.id].fiyat * x.adet, 0);
    const kargo = ara === 0 || ara >= KARGO_ESIK ? 0 : KARGO;
    return { ara, kargo, genel: ara + kargo };
  }
};
console.assert(sepet.toplam([{ id: 'teressa-155', adet: 2 }]).genel === 179980 && sepet.toplam([]).genel === 0, 'sepet toplamı');

function rozet() { const n = kac(sepet.al()); document.querySelectorAll('[data-rozet]').forEach(b => { b.textContent = n; b.hidden = !n; }); }

const UST = `<div class="kap ust-ic">
  <a class="marka" href="index.html" aria-label="Binna Home ana sayfa">BİNNA<span>HOME</span></a>
  <nav id="menu" class="menu" aria-label="Ana menü">
    <a href="urun.html?m=vionna">Vionna</a>
    <a href="urun.html?m=teressa">Teressa</a>
    <a href="index.html#olcu">Ölçü</a>
    <a href="index.html#sorular">Sorular</a>
    <a href="iletisim.html">İletişim</a>
  </nav>
  <div class="ust-sag">
    <a class="sepet-ikon" href="sepet.html" aria-label="Sepet"><img src="ikon/handbag.svg" alt="" width="26" height="26"><b data-rozet hidden></b></a>
    <button class="menu-ac" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menüyü aç"><img src="ikon/list.svg" alt="" width="24" height="24"></button>
  </div>
</div>`;

const ALT = `<div class="kap alt-ic">
  <p class="alt-marka" aria-hidden="true">BİNNA HOME</p>
  <div class="alt-kol">
    <a href="urun.html?m=vionna">Vionna pamuklu yorgan</a>
    <a href="urun.html?m=teressa">Teressa tela yorgan</a>
    <a href="${MAGAZA}" target="_blank" rel="noopener">Trendyol mağazamız</a>
  </div>
  <div class="alt-kol">
    <a href="iletisim.html">İletişim</a>
    <a href="islem-rehberi.html">İşlem Rehberi</a>
    <a href="iade.html">Cayma, iade ve teslimat</a>
    <a href="mesafeli-satis.html">Mesafeli satış sözleşmesi</a>
  </div>
  <div class="alt-kol">
    <a href="kvkk.html">KVKK aydınlatma metni</a>
    <a href="cerez.html">Çerez politikası</a>
    <button type="button" class="cerez-ac">Çerez tercihleri</button>
  </div>
  <p class="alt-not">Denizli · Kart ve havale ile ödeme · Ön tasarım: bu sitede sipariş oluşmaz</p>
</div>`;

function iskelet() {
  const ust = $('[data-ust]'), alt = $('[data-alt]');
  if (ust) ust.innerHTML = UST;
  if (alt) alt.innerHTML = ALT;
  const aktif = location.pathname.split('/').pop() + location.search;
  document.querySelectorAll('.menu a, .alt-kol a').forEach(a => { if (a.getAttribute('href') === aktif) a.setAttribute('aria-current', 'page'); });
  const btn = $('.menu-ac'), menu = $('#menu');
  if (btn) {
    const kapat = acik => { menu.classList.toggle('acik', acik); btn.setAttribute('aria-expanded', acik); btn.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç'); $('img', btn).src = acik ? 'ikon/x.svg' : 'ikon/list.svg'; };
    btn.addEventListener('click', () => kapat(!menu.classList.contains('acik')));
    menu.addEventListener('click', e => { if (e.target.tagName === 'A') kapat(false); });
  }
  rozet();
  cerez();
}

function cerez() {
  let kutu = $('#cerez');
  if (!kutu) {
    document.body.insertAdjacentHTML('beforeend', `<div class="cerez" id="cerez" role="dialog" aria-label="Çerez tercihi" hidden>
      <p>Zorunlu çerezler sepetiniz için kullanılır. Ziyaret istatistiği için ek çerezlere izin verir misiniz? <a href="cerez.html">Çerez politikası</a></p>
      <div class="cerez-dug"><button type="button" data-cerez="red">Reddet</button><button type="button" data-cerez="kabul">Kabul et</button></div>
    </div>`);
    kutu = $('#cerez');
    kutu.addEventListener('click', e => { const k = e.target.dataset.cerez; if (k) { localStorage.setItem('binna-cerez', k); kutu.hidden = true; } });
  }
  if (!localStorage.getItem('binna-cerez')) kutu.hidden = false;
  document.querySelectorAll('.cerez-ac').forEach(b => b.onclick = () => { kutu.hidden = false; });
}

function eklendi(id) {
  let n = $('#eklendi');
  if (!n) {
    document.body.insertAdjacentHTML('beforeend', '<div class="eklendi" id="eklendi" role="status" aria-live="polite"></div>');
    n = $('#eklendi');
  }
  const u = URUNLER[id];
  n.innerHTML = `<img src="${MODEL[u.model].img}" alt="" width="56" height="70"><span><b>Sepete eklendi</b>${urunAd(id)}</span><a href="sepet.html">Sepete git (${kac(sepet.al())})</a>`;
  n.classList.remove('gorun'); void n.offsetWidth; n.classList.add('gorun');
  clearTimeout(eklendi.z); eklendi.z = setTimeout(() => n.classList.remove('gorun'), 4500);
}

// Satıcı bilgisi gelene kadar yer tutucu
const SATICI = {
  unvan: '<mark class="doldur">[Satıcının ticaret unvanı]</mark>',
  no: '<mark class="doldur">[MERSİS no ya da vergi kimlik no]</mark>',
  adres: '<mark class="doldur">[Merkez adresi]</mark>, Denizli',
  tel: '<mark class="doldur">[Telefon]</mark>',
  eposta: '<mark class="doldur">[E-posta]</mark>',
  kep: '<mark class="doldur">[KEP adresi]</mark>',
  kargo: '<mark class="doldur">[Anlaşmalı kargo firması]</mark>'
};

function belge(tur, sip) {
  const s = sip?.sepet?.length ? sip.sepet : null;
  const t = s ? sepet.toplam(s) : null;
  const tarih = new Date().toLocaleDateString('tr-TR');
  const satirlar = s ? s.map(x => `<tr><td>${urunAd(x.id)}<br><small>${MODEL[URUNLER[x.id].model].kisa}, silikon dolgu, baklava dikiş, fermuarlı saklama çantasıyla</small></td><td>${x.adet}</td><td>${tl(URUNLER[x.id].fiyat * x.adet)}</td></tr>`).join('') : '<tr><td colspan="3">Sipariş sırasında seçilen ürünler, adetleri ve fiyatları buraya yazılır.</td></tr>';
  const alici = sip?.alici ? `${sip.alici.ad}<br>${sip.alici.adres}, ${sip.alici.ilce} / ${sip.alici.il}<br>${sip.alici.tel} · ${sip.alici.eposta}` : 'Sipariş sırasında girilen ad, adres, telefon ve e-posta';
  const tablo = `<table class="belge-tablo"><thead><tr><th>Ürün ve temel nitelikleri</th><th>Adet</th><th>Tutar</th></tr></thead><tbody>${satirlar}</tbody>
    <tfoot>${t ? `<tr><td colspan="2">Kargo</td><td>${t.kargo ? tl(t.kargo) : 'Ücretsiz'}</td></tr><tr><td colspan="2"><b>Toplam (KDV dahil)</b></td><td><b>${tl(t.genel)}</b></td></tr>` : ''}</tfoot></table>`;
  const odeme = sip?.odeme === 'havale' ? 'Havale / EFT' : sip?.odeme === 'kart' ? 'Kredi veya banka kartı (iyzico güvenli ödeme sayfası)' : 'Kart ya da havale / EFT';
  const ortak = `
    <h3>1. Satıcı</h3>
    <p>${SATICI.unvan}<br>${SATICI.no}<br>${SATICI.adres}<br>Telefon: ${SATICI.tel} · E-posta: ${SATICI.eposta} · KEP: ${SATICI.kep}<br>Şikâyetler aynı adres, telefon ve e-postaya iletilir.</p>
    <h3>2. Alıcı</h3><p>${alici}</p>
    <h3>3. Ürün, fiyat ve ödeme</h3>${tablo}
    <p>Ödeme yöntemi: ${odeme}. Fiyatlara KDV dahildir. 350 TL ve üzeri siparişte kargo ücretsizdir; altındaki siparişte kargo ücreti ${tl(KARGO)} olarak sepette gösterilir. Başka ek masraf yoktur.</p>
    <h3>4. Teslimat</h3>
    <p>Sipariş, ödemenin onaylanmasından sonra en geç 2 iş günü içinde ${SATICI.kargo} ile kargoya verilir ve Türkiye içindeki adrese teslim edilir. Teslim süresi hiçbir durumda 30 günü geçmez. Ürün gönderilemezse durum 3 gün içinde alıcıya bildirilir ve ödenen tutarın tamamı bildirimden itibaren 14 gün içinde iade edilir. Ürün alıcıya teslim edilene kadar kayıp ve hasardan satıcı sorumludur.</p>
    <h3>5. Cayma hakkı</h3>
    <p>Alıcı, ürünü teslim aldığı günden itibaren 14 gün içinde gerekçe göstermeden ve ceza ödemeden sözleşmeden cayabilir. Ürün teslim edilmeden önce de cayma hakkı kullanılabilir. Bildirim; <a href="iade.html">iade sayfasındaki form</a>, ${SATICI.eposta} adresine e-posta ya da ${SATICI.adres} adresine yazılı olarak yapılır.</p>
    <p>Alıcı, cayma bildiriminden sonraki 14 gün içinde ürünü ${SATICI.kargo} ile iade kodunu kullanarak gönderir. <b>İade kargo ücretini satıcı öder.</b> Kargo firmasının alıcının bulunduğu yerde şubesi yoksa ürün satıcı tarafından adresten aldırılır. Ödenen tutarın tamamı, kargo ücreti dahil, ürünün iade kargosuna teslim edildiği tarihten itibaren 14 gün içinde, ödemenin yapıldığı araçla ve tek seferde iade edilir.</p>
    <p>Bu üründe cayma hakkının istisnası yoktur. Ürünün işleyişine ve kullanım talimatına uygun kullanımdan doğan değişikliklerden alıcı sorumlu değildir.</p>
    <h3>6. Uyuşmazlık</h3>
    <p>Alıcı, şikâyet ve itirazlarını parasal sınırlar içinde bulunduğu yerin ya da işlemin yapıldığı yerin tüketici hakem heyetine, sınırın üzerindeki uyuşmazlıklarda arabulucuya başvurduktan sonra tüketici mahkemesine iletebilir.</p>`;
  if (tur === 'on') return `<h2>Ön bilgilendirme formu</h2><p class="belge-tarih">Tarih: ${tarih}</p>${ortak}
    <h3>7. Onay</h3><p>Alıcı, bu formu siparişi onaylamadan önce okuduğunu, siparişin ödeme yükümlülüğü doğurduğunu bildiğini ve formun bir kopyasının sipariş e-postasıyla kendisine gönderileceğini kabul eder.</p>`;
  return `<h2>Mesafeli satış sözleşmesi</h2><p class="belge-tarih">Tarih: ${tarih}</p>
    <p>Bu sözleşme, aşağıdaki satıcı ile alıcı arasında, alıcının binnahome.com üzerinden verdiği sipariş için 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği'ne göre kurulmuştur. Ön bilgilendirme formu bu sözleşmenin ayrılmaz parçasıdır.</p>${ortak}
    <h3>7. Kayıt ve yürürlük</h3><p>Sözleşme, alıcının sipariş sayfasında onay vermesiyle kurulur. Sözleşme ve sipariş kayıtları satıcı tarafından 3 yıl saklanır ve sipariş e-postasıyla alıcıya gönderilir; alıcı istediğinde yeniden iletilir.</p>`;
}

document.addEventListener('DOMContentLoaded', iskelet);
