document.addEventListener("DOMContentLoaded", function () {
  // Tombol Pesan
  document.getElementById("pesanBtn").addEventListener("click", function () {
    alert("Halo, saya I Gede Daniswara Mahaputra, selamat datang di website saya!");
  });

  // Tombol Ubah Tema
  document.getElementById("temaBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
  });
});
