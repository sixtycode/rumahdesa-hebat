<template>
  <div class="irfan_wrapper">
    <header id="irfan_header">
      <nav class="irfan_nav_container">
        <a href="/" class="irfan_logo">
          <img src="/public/logo.png" alt="Logo" />
          Rumah Desa Hebat
        </a>
        <button class="irfan_menu_toggle" id="irfan_menu_toggle">
          &#9776;
        </button>
        <ul class="irfan_menu" id="irfan_menu">
          <li><a href="/" class="irfan_active">Home</a></li>
          <li>
            <a href="/beasiswa-pemerintah">Beasiswa Pemerintah</a>
          </li>
          <li><a href="/beasiswa-swasta">Beasiswa Swasta</a></li>
          <li><a href="/panduan">Panduan</a></li>
          <li><a href="/testimoni">Kisah</a></li>
          <li><a href="/buku-tamu">Buku Tamu</a></li>
          <li><a href="/tentang-kami">Tentang Kami</a></li>
        </ul>
      </nav>
    </header>

    <main>
      <div class="irfan_search_container">
        <input
          type="text"
          id="irfan_search_bar"
          placeholder="Cari beasiswa ..."
        />
      </div>

      <div class="irfan_slider_container">
        <div class="irfan_slider">
          <div class="irfan_slide">
            <img src="/public/banner1.png" alt="Banner Pendidikan 1" />
            <div class="irfan_slide_content"></div>
          </div>
          <div class="irfan_slide">
            <img src="/public/banner1.png" alt="Banner Pendidikan 2" />
            <div class="irfan_slide_content"></div>
          </div>
        </div>
        <div class="irfan_slider_nav">
          <button class="irfan_slider_btn" id="irfan_prev_slide">
            &#10094;
          </button>
          <button class="irfan_slider_btn" id="irfan_next_slide">
            &#10095;
          </button>
        </div>
      </div>

      <div class="irfan_container">
        <h1>Selamat Datang di Rumah Desa Hebat</h1>
        <p>
          Rumah Desa Hebat didirikan pada tahun 2018 sebagai wadah bagi generasi
          desa untuk menggali dan mengembangkan potensi yang mereka miliki.
          Sejak awal berdiri, Rumah Desa Hebat berkomitmen memberikan kesempatan
          yang sama bagi seluruh masyarakat desa, termasuk mereka yang kurang
          mampu, agar dapat belajar, berkreasi, dan berdaya. Melalui pelatihan,
          pendampingan, serta kegiatan sosial, Rumah Desa Hebat terus berupaya
          menciptakan generasi desa yang mandiri, kreatif, dan siap membangun
          masa depan yang lebih baik.
        </p>

        <section class="irfan_logo_section">
          <h3>Didukung Oleh:</h3>
          <div class="irfan_logo_grid">
            <img src="/public/ucn.png" alt="Logo ucn" />
            <img src="/public/uwk.png" alt="Logo uwk" />
            <img src="/public/pdv.png" alt="Logo pdv" />
            <img src="/public/itmr.png" alt="Logo pdv" />
          </div>

          <div class="irfan_logo_beasiswa">
            <img src="/public/lpdp.jpg" alt="Logo lpdp" />
            <img src="/public/logokip.jpg" alt="Logo kip" />
            <img src="/public/logoastra.jpg" alt="Logo Astra" />
            <img src="/public/PSF_Logo.png" alt="Logo Sampoerna" />
            <img src="/public/logodjarum.png" alt="Logo djarum" />
          </div>
        </section>
      </div>
    </main>

    <footer id="irfan_footer">
      <p>© 2025 Moh Irfan Syauqi | Rumah Desa Hebat</p>
      <p>Universitas Perjuangan Tasikmalaya</p>
    </footer>
  </div>
</template>
