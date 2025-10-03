// 1. Import library yang dibutuhkan DAN Klien Supabase
const express = require("express");
const path = require("path");
const supabase = require('./supabaseClient.js'); // PASTIKAN FILE INI ADA
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Pengaturan EJS dan folder public
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Route utama untuk halaman home (INI BAGIAN YANG DIPERBARUI)
app.get("/", async (req, res) => {
  try {
    // 2. Ambil semua data testimoni dari Supabase sebelum merender halaman
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    // 3. Kirim data testimoni dan JUMLAHNYA ke file EJS
    res.render("index", {
      title: "Elpyand Portfolio",
      testimonials: data,
      testimoniCount: data.length // <-- PENYESUAIAN ADA DI SINI
    });
  } catch (err) {
    console.error("Gagal mengambil data testimonials:", err.message);
    res.status(500).send("Terjadi kesalahan pada server.");
  }
});

// Route untuk MENYIMPAN testimoni baru
app.post("/testimoni", async (req, res) => {
  try {
    const { nama, pesan } = req.body;

    if (!nama || !pesan) {
      return res.status(400).send("Nama dan pesan tidak boleh kosong.");
    }

    const { error } = await supabase
      .from('testimonials')
      .insert([{ nama: nama, pesan: pesan }]);

    if (error) throw error;
    
    console.log(`Testimoni baru dari ${nama} berhasil ditambahkan ke Supabase.`);
    res.redirect('/');
  } catch (err) {
    console.error("Gagal menyimpan testimoni:", err.message);
    res.status(500).send("Terjadi kesalahan pada server.");
  }
});

// Route untuk form kontak
app.post("/contact", (req, res) => {
  const { nama, email, hp, pesan } = req.body;
  if (!nama || !email || !hp || !pesan) {
    return res.status(400).json({ message: "Semua field wajib diisi." });
  }
  console.log("Pesan Kontak Baru Diterima:", { nama, email, hp, pesan });
  res.status(200).json({ message: "Sukses! Pesan Anda telah diterima." });
});

// Menjalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});