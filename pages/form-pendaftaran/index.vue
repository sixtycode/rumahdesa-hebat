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
          <li><a href="/buku=tamu">Buku Tamu</a></li>
          <li><a href="/tentang-kami">Tentang Kami</a></li>
        </ul>
      </nav>
    </header>

    <main class="irfan_container">
      <h1>Formulir Pendaftaran Beasiswa</h1>
      <p>
        Silakan isi formulir di bawah ini untuk mendaftar. (Ini adalah halaman
        demo, data tidak disimpan).
      </p>

      <form class="irfan_form" id="irfan_form_pendaftaran">
        <div class="irfan_form_group">
          <label for="irfan_nama">Nama Lengkap (Wajib)</label>
          <input
            type="text"
            id="irfan_nama"
            name="nama"
            placeholder="Masukkan nama lengkap Anda"
          />
        </div>

        <div class="irfan_form_group">
          <label for="irfan_email">Email Aktif (Wajib)</label>
          <input
            type="email"
            id="irfan_email"
            name="email"
            placeholder="contoh@email.com"
          />
        </div>

        <div class="irfan_form_group">
          <label for="irfan_asal">Asal Sekolah / Kampus (Wajib)</label>
          <input
            type="text"
            id="irfan_asal"
            name="asal"
            placeholder="Misal: SMAN 1 Jakarta"
          />
        </div>

        <div class="irfan_form_group">
          <label for="irfan_pilihan">Pilihan Kategori Beasiswa</label>
          <select id="irfan_pilihan" name="pilihan">
            <option value="">-- Pilih Kategori --</option>
            <option value="pemerintah">Pemerintah (KIP, LPDP, dll)</option>
            <option value="swasta">Swasta (Djarum, Astra, dll)</option>
          </select>
        </div>

        <div class="irfan_form_group">
          <label for="irfan_alasan">Alasan Mengajukan Beasiswa (Singkat)</label>
          <textarea
            id="irfan_alasan"
            name="alasan"
            rows="5"
            placeholder="Jelaskan motivasi Anda..."
          ></textarea>
        </div>

        <div class="irfan_form_group">
          <button type="submit" class="irfan_btn">Kirim Pendaftaran</button>
        </div>
      </form>
    </main>

    <footer id="irfan_footer">
      <p>© 2025 Moh Irfan Syauqi | Rumah Desa Hebat</p>
      <p>Universitas Perjuangan Tasikmalaya</p>
    </footer>
  </div>
</template>
