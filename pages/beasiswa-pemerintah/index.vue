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
            <a href="/beasiswa-pemerintah" class="irfan_active"
              >Beasiswa Pemerintah</a
            >
          </li>
          <li><a href="/beasiswa-swasta">Beasiswa Swasta</a></li>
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
          placeholder="Cari beasiswa ..."
        />
      </div>
      <h1>Daftar Beasiswa Pemerintah</h1>
      <p>
        Temukan program beasiswa yang didanai oleh pemerintah untuk jenjang D3,
        S1, S2, dan S3.
      </p>

      <div class="irfan_card_container">
        <div class="irfan_card">
          <img
            src="/public/kip.jpg"
            alt="Beasiswa KIP Kuliah"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa KIP Kuliah</h3>
            <p>
              Bantuan biaya pendidikan dari pemerintah bagi lulusan SMA/SMK
              sederajat yang memiliki potensi akademik baik namun memiliki
              keterbatasan ekonomi.
            </p>
            <a href="/form-pendaftaran" class="irfan_btn">Daftar Sekarang</a>
          </div>
        </div>

        <div class="irfan_card">
          <img
            src="/public/lpdp.jpg"
            alt="Beasiswa LPDP"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa LPDP</h3>
            <p>
              Beasiswa penuh untuk jenjang S2 dan S3 di dalam maupun luar negeri
              yang dikelola oleh Lembaga Pengelola Dana Pendidikan (LPDP)
              Kemenkeu.
            </p>
            <a href="/form-pendaftaran" class="irfan_btn">Daftar Sekarang</a>
          </div>
        </div>

        <div class="irfan_card">
          <img
            src="/public/adik.jpg"
            alt="Beasiswa Afirmasi"
            class="irfan_card_image"
          />
          <div class="irfan_card_content">
            <h3>Beasiswa Afirmasi (ADik)</h3>
            <p>
              Program beasiswa khusus untuk putra-putri dari daerah 3T
              (Terdepan, Terluar, Tertinggal) serta Papua dan Papua Barat untuk
              melanjutkan studi di PTN.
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
