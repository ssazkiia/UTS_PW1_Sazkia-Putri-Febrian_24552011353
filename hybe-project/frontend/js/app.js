const FOOTER_TEXT = "@Copyright by 24552011353_Sazkia Putri Febrian_TIF RP24B CID";
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  const f = document.getElementById("footer");
  if (f) f.textContent = FOOTER_TEXT;
});

// ---------- Halaman Utama ----------
function renderArtists() {
  const wrap = document.getElementById("artist-list");
  if (!wrap) return;
  wrap.innerHTML = artists.map(a => `
    <div class="col-md-4 col-sm-6">
      <div class="card h-100 p-4 text-center">
        <div class="logo-box">
          <img src="${a.logo}" alt="Logo ${a.name}" onerror="this.replaceWith('🎤')">
        </div>
        <h5 class="mt-3">${a.name}</h5>
        <div><span class="label-pill">${a.label}</span></div>
        <p class="text-muted small mt-2">Debut ${a.debut}</p>
        <a href="detail.html?id=${a.id}" class="btn btn-hybe mt-auto">Lihat Detail</a>
      </div>
    </div>`).join("");
}

function renderStats() {
  const box = document.getElementById("stats");
  if (!box) return;
  const labels = new Set(artists.map(a => a.label)).size;
  const first = Math.min(...artists.map(a => a.debut));
  const items = [[artists.length, "Artis"], [labels, "Label"], [first, "Debut Pertama"]];
  box.innerHTML = items.map(x =>
    `<div class="col-4"><div class="stat-card"><h3>${x[0]}</h3><small class="text-muted">${x[1]}</small></div></div>`
  ).join("");
}

// ---------- Halaman Detail ----------
function renderDetail() {
  const box = document.getElementById("detail");
  if (!box) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const a = artists.find(x => x.id === id);
  if (!a) { box.innerHTML = '<div class="alert alert-warning">Data tidak ditemukan.</div>'; return; }
  box.innerHTML = `
    <div class="card p-4">
      <div class="logo-box logo-box-lg">
        <img src="${a.logo}" alt="Logo ${a.name}" onerror="this.replaceWith('🎤')">
      </div>
      <h2 class="text-center">${a.name}</h2>
      <table class="table mt-3">
        <tr><th width="30%">Label</th><td>${a.label}</td></tr>
        <tr><th>Tahun Debut</th><td>${a.debut}</td></tr>
        <tr><th>Deskripsi</th><td>${a.description}</td></tr>
      </table>
      <a href="index.html" class="btn btn-outline-hybe mt-2">&larr; Kembali</a>
    </div>`;
}

// ---------- Registrasi ----------
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const msg = document.getElementById("msg");

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  if (name === "" || email === "" || password === "") {
    msg.innerHTML = '<div class="alert alert-danger">Semua field wajib diisi!</div>';
  } else if (password.length < 6) {
    msg.innerHTML = '<div class="alert alert-danger">Password minimal 6 karakter!</div>';
  } else if (password !== confirm) {
    msg.innerHTML = '<div class="alert alert-danger">Konfirmasi password tidak sama!</div>';
  } else if (users.some(u => u.email === email)) {
    msg.innerHTML = '<div class="alert alert-danger">Email sudah terdaftar!</div>';
  } else {
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registrasi berhasil! Silakan login.");
    location.href = "login.html";
  }
}

// ---------- Login (validasi pakai if) ----------
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email);

  if (email === "" || password === "") {
    msg.innerHTML = '<div class="alert alert-danger">Email dan password wajib diisi!</div>';
  } else if (!user) {
    msg.innerHTML = '<div class="alert alert-danger">Email belum terdaftar!</div>';
  } else if (user.password !== password) {
    msg.innerHTML = '<div class="alert alert-danger">Password salah!</div>';
  } else {
    sessionStorage.setItem("loggedIn", JSON.stringify(user));
    location.href = "menu.html";   // login benar -> Halaman Menu Utama
  }
}

// ---------- Menu Utama (harus login) ----------
function initMenu() {
  const session = sessionStorage.getItem("loggedIn");
  if (!session) { location.href = "login.html"; return; }
  const user = JSON.parse(session);
  document.getElementById("welcome").textContent = "Halo, " + user.name + "! 👋";
  document.getElementById("artist-table").innerHTML = artists.map(a =>
    `<tr><td>${a.id}</td><td>${a.name}</td><td>${a.label}</td><td>${a.debut}</td>
     <td><a href="detail.html?id=${a.id}" class="btn btn-sm btn-hybe">Detail</a></td></tr>`).join("");
}
function logout() { sessionStorage.removeItem("loggedIn"); location.href = "login.html"; }