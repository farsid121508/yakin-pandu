/* ===== TETAPAN: tukar nombor WhatsApp utama di sini =====
   Nombor kedua dan pautan asal ada dalam index.html (cari "wa.me"). */
const WA_UTAMA = "60168308949";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
const waLink = t => `https://wa.me/${WA_UTAMA}?text=${encodeURIComponent(t)}`;
const rm = n => "RM" + n.toLocaleString("en-MY");

/* Data kereta dibaca terus dari kad dalam index.html, jadi harga hanya perlu ditukar di satu tempat */
const KERETA = $$(".unit").map(u => ({ id: u.dataset.id, nama: u.dataset.nama, harga: +u.dataset.harga, guna: $(".guna", u).textContent, warna: u.dataset.warna }));
const cari = id => KERETA.find(k => k.id === id);
$$(".unit").forEach(u => {
  const k = cari(u.dataset.id);
  $(".harga b", u).textContent = rm(k.harga);
  $(".wa", u).href = waLink(`Salam Yakin Pandu, saya nak tempah ${k.nama} (${rm(k.harga)} sehari). Ada kosong tak?`);
});

/* Kepala */
const kepala = $(".kepala");
const semakKepala = () => kepala.classList.toggle("gelap", scrollY > 30);
addEventListener("scroll", semakKepala, { passive: true }); semakKepala();

/* ===== Bilik pameran ===== */
let semasa = KERETA.findIndex(k => k.id === "myvi"), sibuk = false;
const pentas = $(".pentas"), jalur = $(".jalur");
KERETA.forEach((k, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.setAttribute("aria-label", "Tunjuk " + k.nama);
  b.innerHTML = `<img src="images/cars/${k.id}_kecil.webp" alt="" width="82" height="46">`;
  b.onclick = () => tunjuk(i); jalur.append(b);
});
function isiPapan() {
  const k = KERETA[semasa];
  $("#namaKereta").textContent = k.nama; $("#gunaKereta").textContent = k.guna; $("#hargaKereta").textContent = k.harga;
  document.documentElement.style.setProperty("--cat", k.warna);
  $("#waHero").href = waLink(`Salam Yakin Pandu, saya berminat nak sewa ${k.nama}. Boleh bagi info lanjut?`);
  $$("button", jalur).forEach((b, i) => {
    b.setAttribute("aria-pressed", i === semasa);
    if (i === semasa) jalur.scrollTo({ left: b.offsetLeft - jalur.clientWidth / 2 + 41, behavior: tenang ? "auto" : "smooth" });
  });
}
async function tunjuk(i) {
  i = (i + KERETA.length) % KERETA.length;
  if (sibuk || i === semasa) return;
  sibuk = true; semasa = i;
  const kotak = $(".kereta"), src = `images/cars/${KERETA[i].id}.webp`, im = new Image();
  im.src = src; const sedia = im.decode().catch(() => {});
  if (!tenang) { kotak.classList.add("pergi"); laju = 5; await new Promise(r => setTimeout(r, 330)); }
  await sedia;
  $$("img", kotak).forEach(x => x.src = src); $("img", kotak).alt = KERETA[i].nama;
  isiPapan(); kotak.classList.remove("pergi");
  if (!tenang) { kotak.classList.add("datang"); setTimeout(() => kotak.classList.remove("datang"), 620); }
  sibuk = false;
}
$("#sebelum").onclick = () => tunjuk(semasa - 1);
$("#selepas").onclick = () => tunjuk(semasa + 1);
let x0 = null;
pentas.addEventListener("pointerdown", e => x0 = e.clientX);
addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) tunjuk(semasa + (e.clientX < x0 ? 1 : -1)); x0 = null; });

/* Jalan malam: cahaya lalu dari kiri ke kanan */
let laju = 1;
(() => {
  const c = $("#jalan"), g = c.getContext("2d"); let W, H, garis = [], bintang = [], nampak = true;
  const saiz = () => {
    const d = Math.min(devicePixelRatio, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    bintang = Array.from({ length: 70 }, () => [Math.random() * W, Math.random() * H * .42, Math.random() * 1.3 + .3]);
    garis = Array.from({ length: 24 }, () => { const z = Math.random(); return { x: Math.random() * W, z, p: 60 + z * 260, w: ["#27c8ff", "#f0289a", "#ffd02e", "#ffffff"][Math.random() * 4 | 0] }; });
    lukis(0);
  };
  const lukis = gerak => {
    g.clearRect(0, 0, W, H); const ufuk = H * (W > 820 ? .665 : .685);
    g.fillStyle = "rgba(255,255,255,.75)"; bintang.forEach(([x, y, r]) => g.fillRect(x, y, r, r));
    for (const s of garis) {
      s.x += gerak * (2 + s.z * 11); if (s.x > W + 40) s.x = -s.p - Math.random() * 200;
      const y = ufuk + 6 + s.z * s.z * (H - ufuk) * .95, p = s.p * (gerak > 1.5 ? 1.8 : 1), l = g.createLinearGradient(s.x, 0, s.x + p, 0);
      l.addColorStop(0, "transparent"); l.addColorStop(1, s.w); g.globalAlpha = .22 + s.z * .5; g.fillStyle = l; g.fillRect(s.x, y, p, 1 + s.z * 3.4);
    }
    g.globalAlpha = 1;
  };
  addEventListener("resize", saiz); saiz();
  if (tenang) return;
  new IntersectionObserver(e => nampak = e[0].isIntersecting).observe(c);
  let t0 = 0;
  const pusing = t => { const dt = Math.min((t - t0) / 16.7, 3); t0 = t; laju += (1 - laju) * .035; if (nampak) lukis(laju * dt); requestAnimationFrame(pusing); };
  requestAnimationFrame(pusing);
})();
isiPapan();

/* ===== Papan ketibaan ===== */
$$(".huruf").forEach(h => {
  const t = h.textContent.trim(); h.setAttribute("role", "img"); h.setAttribute("aria-label", t);
  h.innerHTML = [...t].map(c => c === " " ? '<i class="kosong"></i>' : `<i>${c}</i>`).join("");
});
if (!tenang) new IntersectionObserver((e, o) => {
  if (!e[0].isIntersecting) return; o.disconnect();
  $$(".flap .huruf i:not(.kosong)").forEach((i, n) => {
    const a = i.textContent; let k = 5 + n * .55 | 0;
    const j = setInterval(() => { i.textContent = k-- > 0 ? "ABCDEFGHIKLMNOPRSTUWY"[Math.random() * 21 | 0] : a; if (k < 0) clearInterval(j); }, 45);
  });
}, { threshold: .45 }).observe($(".flap"));

/* ===== Tapis kereta ===== */
$$(".tapis button").forEach(b => b.onclick = () => {
  $$(".tapis button").forEach(x => x.setAttribute("aria-pressed", x === b));
  let n = 0; $$(".unit").forEach(u => { const ok = b.dataset.tapis === "semua" || u.dataset.jenis.split(" ").includes(b.dataset.tapis); u.hidden = !ok; n += ok; });
  $("#bilangan").textContent = `${n} kereta dipaparkan`;
});

/* ===== Meter sewa ===== */
const mk = $("#meterKereta"), mh = $("#meterHari"), fk = $("#kereta");
const pilihan = KERETA.map(k => `<option value="${k.id}">${k.nama} (${rm(k.harga)} sehari)</option>`).join("");
mk.innerHTML = pilihan; mk.value = "myvi"; fk.insertAdjacentHTML("beforeend", pilihan);
function kira() {
  const k = cari(mk.value), h = +mh.value;
  $("#ledHari").textContent = h; $("#ledJumlah").textContent = k.harga * h;
  mh.style.setProperty("--isi", (h - 1) / 29 * 100 + "%"); mh.setAttribute("aria-valuetext", h + " hari");
  $(".poto").src = `images/cars/${k.id}.webp`; $(".poto").alt = k.nama;
  $$(".pantas button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.h === h));
  $("#notaMeter").textContent = h === 1 ? "Harga untuk 24 jam. Tambah hari, kadar sehari jadi lagi rendah."
    : `Ini kiraan harga biasa. ${h >= 30 ? "Sewa bulanan" : h >= 7 ? "Sewa mingguan" : "Sewa lebih sehari"} ada harga lagi rendah, tanya kami di WhatsApp.`;
  $("#waMeter").href = waLink(`Salam Yakin Pandu, saya nak sewa ${k.nama} selama ${h} hari. Harga biasa ${rm(k.harga * h)}. Boleh bagi harga terbaik?`);
}
mk.onchange = mh.oninput = kira;
$$(".pantas button").forEach(b => b.onclick = () => { mh.value = b.dataset.h; kira(); });
$$("[data-kira]").forEach(a => a.addEventListener("click", () => { mk.value = a.dataset.kira; kira(); }));
kira();

/* ===== Borang ke WhatsApp ===== */
const f = $("#borang"), hariIni = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
f.ambil.min = f.pulang.min = hariIni;
const tarikh = s => s ? new Date(s + "T00:00").toLocaleDateString("ms-MY", { day: "numeric", month: "short", year: "numeric" }) : "Belum pilih";
const bilHari = () => f.ambil.value && f.pulang.value && f.pulang.value >= f.ambil.value ? Math.max(1, Math.round((new Date(f.pulang.value) - new Date(f.ambil.value)) / 864e5)) : 0;
function ringkas() {
  const k = cari(f.kereta.value), h = bilHari();
  $("#tiketNama").textContent = k ? k.nama : "Pilih kereta dulu";
  const g = $("#tiketGambar"); g.hidden = !k; if (k) { g.src = `images/cars/${k.id}_kecil.webp`; g.alt = k.nama; }
  $("#tAmbil").textContent = tarikh(f.ambil.value); $("#tPulang").textContent = tarikh(f.pulang.value);
  $("#tTempoh").textContent = h ? h + " hari" : "Belum pilih"; $("#tTempat").textContent = f.lokasi.value === "Lokasi lain" ? (f.alamat.value || "Lokasi lain") : f.lokasi.value;
  $("#tHarga").textContent = k ? (h ? rm(k.harga * h) : rm(k.harga) + " sehari") : "Belum pilih";
  $("#kotakAlamat").hidden = f.lokasi.value !== "Lokasi lain";
}
f.addEventListener("input", e => {
  if (e.target === f.ambil && f.ambil.value) { f.pulang.min = f.ambil.value; }
  if (e.target.getAttribute("aria-invalid")) { e.target.removeAttribute("aria-invalid"); $("#r_" + e.target.name).textContent = ""; }
  ringkas();
});
f.addEventListener("submit", e => {
  e.preventDefault(); const salah = [];
  const semak = (n, ok, m) => { $("#r_" + n).textContent = ok ? "" : m; ok ? f[n].removeAttribute("aria-invalid") : (f[n].setAttribute("aria-invalid", true), salah.push(f[n])); };
  semak("nama", f.nama.value.trim(), "Isi nama anda.");
  semak("telefon", f.telefon.value.replace(/\D/g, "").length >= 9, "Isi nombor telefon yang lengkap, contohnya 012 345 6789.");
  semak("kereta", f.kereta.value, "Pilih satu kereta.");
  semak("ambil", f.ambil.value >= hariIni && f.ambil.value, "Pilih tarikh ambil, hari ini atau selepasnya.");
  semak("pulang", f.pulang.value && f.pulang.value >= f.ambil.value, "Tarikh pulang mesti sama atau selepas tarikh ambil.");
  semak("alamat", f.lokasi.value !== "Lokasi lain" || f.alamat.value.trim(), "Tulis lokasi penghantaran.");
  if (salah.length) return salah[0].focus();
  const k = cari(f.kereta.value), h = bilHari();
  const t = ["Salam Yakin Pandu, saya nak tempah kereta.", "", `*Nama:* ${f.nama.value.trim()}`, `*Telefon:* ${f.telefon.value.trim()}`, `*Kereta:* ${k.nama} (${rm(k.harga)} sehari)`,
    `*Tarikh ambil:* ${tarikh(f.ambil.value)}`, `*Tarikh pulang:* ${tarikh(f.pulang.value)}`, `*Tempoh:* ${h} hari`,
    `*Lokasi:* ${f.lokasi.value === "Lokasi lain" ? f.alamat.value.trim() : f.lokasi.value}`, `*Cara pandu:* ${f.pandu.value}`,
    f.catatan.value.trim() && `*Catatan:* ${f.catatan.value.trim()}`, "", `Harga biasa ${rm(k.harga * h)}. Mohon sahkan harga terbaik dan kekosongan.`].filter(x => x !== false && x !== "" || x === "" ).filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  const url = waLink(t);
  $("#status").innerHTML = `Maklumat dah siap. Tekan Send dalam WhatsApp untuk hantar. <a href="${url}" target="_blank" rel="noopener">WhatsApp tak terbuka? Buka di sini</a>`;
  if (!window.open(url, "_blank")) location.href = url;
});
$$("[data-pandu]").forEach(a => a.addEventListener("click", () => { f.pandu.value = a.dataset.pandu; }));
ringkas();
