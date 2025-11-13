// js/script.js

// Menjalankan script setelah DOM selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  // --- 1. Menu Hamburger (Navigasi Responsif) ---
  const menuToggle = document.getElementById("irfan_menu_toggle");
  const menu = document.getElementById("irfan_menu");

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
      menu.classList.toggle("irfan_active");
    });
  }

  // --- 2. Validasi Form Pendaftaran ---
  const registrationForm = document.getElementById("irfan_form_pendaftaran");

  if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
      // Mencegah form dikirim secara default
      event.preventDefault();

      // Ambil nilai dari field
      const nama = document.getElementById("irfan_nama").value.trim();
      const email = document.getElementById("irfan_email").value.trim();
      const asal = document.getElementById("irfan_asal").value.trim();

      // Validasi sederhana (tidak boleh kosong)
      if (nama === "" || email === "" || asal === "") {
        alert("Mohon isi semua field yang wajib diisi (Nama, Email, Asal).");
        return; // Hentikan eksekusi
      }

      // Jika validasi lolos
      alert("Pendaftaran berhasil dikirim. Terima kasih telah mendaftar!");

      // Reset form setelah berhasil
      registrationForm.reset();
    });
  }

  // --- 3. Slider Banner (Halaman Index) ---
  const slider = document.querySelector(".irfan_slider");
  if (slider) {
    const slides = document.querySelectorAll(".irfan_slide");
    const prevBtn = document.getElementById("irfan_prev_slide");
    const nextBtn = document.getElementById("irfan_next_slide");
    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideInterval; // Variabel untuk menyimpan timer

    function showSlide(index) {
      // Cek batas index
      if (index >= totalSlides) {
        currentIndex = 0;
      } else if (index < 0) {
        currentIndex = totalSlides - 1;
      } else {
        currentIndex = index;
      }

      // Geser slider
      const offset = -currentIndex * 100;
      slider.style.transform = `translateX(${offset}%)`;
    }

    // Fungsi untuk memulai atau me-reset auto-slide
    function startAutoSlide() {
      // Hentikan interval sebelumnya (jika ada)
      clearInterval(slideInterval);

      // Mulai interval baru
      slideInterval = setInterval(function () {
        showSlide(currentIndex + 1);
      }, 4000); // 2000ms = 2 detik
    }

    // Tombol Navigasi
    nextBtn.addEventListener("click", function () {
      showSlide(currentIndex + 1);
      startAutoSlide(); // Reset timer saat tombol di-klik
    });

    prevBtn.addEventListener("click", function () {
      showSlide(currentIndex - 1);
      startAutoSlide(); // Reset timer saat tombol di-klik
    });

    // Mulai auto-slide saat halaman dimuat
    startAutoSlide();
  }
  // --- 4. Search Bar (Halaman Beasiswa) ---
  const searchBar = document.getElementById("irfan_search_bar");
  const cardContainer = document.querySelector(".irfan_card_container");

  if (searchBar && cardContainer) {
    const cards = cardContainer.querySelectorAll(".irfan_card");

    searchBar.addEventListener("keyup", function (event) {
      const filter = event.target.value.toLowerCase();

      cards.forEach(function (card) {
        // Cari teks di dalam judul kartu (h3)
        const title = card.querySelector("h3").textContent.toLowerCase();

        // Tampilkan atau sembunyikan kartu
        if (title.includes(filter)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // --- 5. Validasi Form Buku Tamu (Sederhana) ---
  const guestbookForm = document.getElementById("irfan_form_buku_tamu");

  if (guestbookForm) {
    guestbookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nama = document.getElementById("irfan_tamu_nama").value.trim();
      const pesan = document.getElementById("irfan_tamu_pesan").value.trim();

      if (nama === "" || pesan === "") {
        alert("Nama dan Pesan tidak boleh kosong.");
        return;
      }

      alert("Terima kasih atas pesan Anda!");
      guestbookForm.reset();
    });
  }
});
