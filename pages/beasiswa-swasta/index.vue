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
          <li><a href="/">Home</a></li>
          <li>
            <a href="/beasiswa-pemerintah">Beasiswa Pemerintah</a>
          </li>
          <li>
            <a href="/beasiswa-swasta" class="irfan_active">Beasiswa Swasta</a>
          </li>
          <li><a href="/panduan">Panduan</a></li>
          <li><a href="/testimoni">Kisah</a></li>
          <li><a href="/buku-tamu">Buku Tamu</a></li>
          <li><a href="/tentang-kami">Tentang Kami</a></li>
        </ul>
      </nav>
    </header>

    <main class="irfan_container">
      <div class="irfan_search_container">
        <input
          type="text"
          id="irfan_search_bar"
          placeholder="Cari beasiswa pemerintah..."
        />
      </div>
      <h1>Daftar Beasiswa Swasta & Universitas</h1>
      <p>
        Program beasiswa yang ditawarkan oleh perusahaan swasta, yayasan, dan
        pihak universitas.
      </p>

      <div class="irfan_card_container">
        <div class="irfan_card">
          <img
            src="/public/djarum.jpg"
            alt="Beasiswa Djarum"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa Djarum Plus</h3>
            <p>
              Beasiswa prestasi bagi mahasiswa S1/D4 di perguruan tinggi mitra.
              Selain bantuan biaya, juga mendapatkan berbagai pelatihan soft
              skills.
            </p>
            <a href="/form-pendaftaran" class="irfan_btn">Daftar Sekarang</a>
          </div>
        </div>

        <div class="irfan_card">
          <img
            src="/public/astra.jpg"
            alt="Beasiswa Astra"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa Astra 1st</h3>
            <p>
              Beasiswa dari PT Astra International Tbk untuk mahasiswa S1 yang
              aktif berorganisasi dan berprestasi, disertai program pengembangan
              diri.
            </p>
            <a href="/form-pendaftaran" class="irfan_btn">Daftar Sekarang</a>
          </div>
        </div>

        <div class="irfan_card">
          <img
            src="/public/sampoerna.jpeg"
            alt="Beasiswa Sampoerna"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa Sampoerna</h3>
            <p>
              Dikelola oleh Sampoerna Foundation, beasiswa ini bertujuan
              menciptakan calon pemimpin masa depan Indonesia melalui pendidikan
              berstandar internasional.
            </p>
            <a href="/form-pendaftaran" class="irfan_btn">Daftar Sekarang</a>
          </div>
        </div>
      </div>
    </main>

    <footer id="irfan_footer">
      <p>© 2025 Moh Irfan Syauqi | Rumah Desa Hebat</p>
      <p>Universitas Perjuangan Tasikmalaya</p>
    </footer>
  </div>
</template>
