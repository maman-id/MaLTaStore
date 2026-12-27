// Pengumuman di atas semua halaman. Cukup ganti teks di bawah ini.
// Kosongin ("") kalau lagi nggak ada info.
const PENGUMUMAN = "Admin online jam 10.00 — 22.00 WITA";

(function () {
  if (!PENGUMUMAN.trim()) return;
  const d = document.createElement("div");
  d.setAttribute("role", "status");
  d.textContent = PENGUMUMAN;
  d.style.cssText = "max-width:560px;margin:0 auto 14px;padding:8px 12px;border:1.5px solid #f5b700;" +
    "border-radius:8px;background:#fff4e5;color:#3a2c0f;font-size:0.55rem;font-weight:700;";
  document.body.insertBefore(d, document.body.firstChild);
})();
