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
          <li><a href="/beasiswa-swasta">Beasiswa Swasta</a></li>
          <li><a href="/panduan">Panduan</a></li>
          <li><a href="/testimoni">Kisah</a></li>
          <li><a href="/buku-tamu" class="irfan_active">Buku Tamu</a></li>
          <li><a href="/tentang-kami">Tentang Kami</a></li>
        </ul>
      </nav>
    </header>

    <main class="irfan_container">
      <h1>Buku Tamu</h1>
      <p>
        Kami senang mendengar masukan dari Anda. Silakan tinggalkan pesan,
        kesan, atau pertanyaan Anda di bawah ini.
      </p>

      <form class="irfan_form" id="irfan_form_buku_tamu">
        <div class="irfan_form_group">
          <label for="irfan_tamu_nama">Nama Anda</label>
          <input
            type="text"
            id="irfan_tamu_nama"
            name="nama_tamu"
            placeholder="Masukkan nama Anda"
          />
        </div>

        <div class="irfan_form_group">
          <label for="irfan_tamu_pesan">Pesan Anda</label>
          <textarea
            id="irfan_tamu_pesan"
            name="pesan_tamu"
            rows="6"
            placeholder="Tuliskan pesan, kesan, atau pertanyaan Anda..."
          ></textarea>
        </div>

        <div class="irfan_form_group">
          <button type="submit" class="irfan_btn">Kirim Pesan</button>
        </div>
      </form>
    </main>

    <footer id="irfan_footer">
      <p>© 2025 Moh Irfan Syauqi | Rumah Desa Hebat</p>
      <p>Universitas Perjuangan Tasikmalaya</p>
    </footer>
  </div>
</template>
