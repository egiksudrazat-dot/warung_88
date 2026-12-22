# Aplikasi Booking Tempat Makan — WARUNG 88 (Versi Statis / GitHub Pages)

Aplikasi web reservasi tempat makan **WARUNG 88** bertema **Tradisional Jawa Modern** menggunakan **HTML5, CSS3, Bootstrap 5, dan JavaScript murni** (`localStorage`) sehingga dapat langsung di-deploy ke **GitHub Pages** tanpa server PHP maupun database MySQL.

---

## 1. Struktur Folder & File

```text
warung88/
├── admin/
│   ├── area.html                # Kelola data area (Aula, Lesehan, VIP, Outdoor)
│   ├── booking.html             # Daftar reservasi & ubah status booking
│   ├── customer.html            # Kelola data customer
│   ├── index.html               # Dashboard ringkasan Admin
│   ├── laporan.html             # Laporan transaksi & cetak laporan
│   ├── login.html               # Login khusus Admin/Kasir
│   ├── meja.html                # Kelola meja & kursi
│   └── pembayaran.html          # Konfirmasi pembayaran & lihat bukti
├── assets/
│   ├── css/style.css            # Tema Cokelat Tua, Kayu, Cream, Orange + Batik
│   ├── images/                  # Logo, foto area (.jpeg), dan ilustrasi (.svg)
│   └── js/
│       ├── app.js               # Data awal, session, helper & state localStorage
│       └── seat-layout.js       # Komponen Denah Tempat Duduk interaktif
├── customer/
│   ├── index.html               # Dashboard Customer
│   ├── profil.html              # Ubah profil & ganti password
│   └── riwayat_booking.html     # Riwayat booking, batal booking, cetak bukti
├── area.html                    # Halaman 4 Area & Denah Kursi interaktif
├── booking.html                 # Formulir Booking + anti double-booking
├── index.html                   # Landing Page Warung 88
├── invoice.html                 # Halaman Bukti Pembayaran & Invoice (cetak)
├── login.html                   # Login Customer
├── pembayaran.html              # Halaman Pembayaran (Transfer, QRIS, E-Wallet, Cash)
└── register.html                # Registrasi Akun Customer
```

---

## 2. Akun Pengujian (Data Contoh `localStorage`)

- **Admin (Super Admin)**
  - Halaman: `admin/login.html`
  - Username: `admin`
  - Password: `wr88admin@kasir`
- **Kasir**
  - Username: `kasir88`
  - Password: `kasir123`
- **Customer Contoh**
  - Halaman: `login.html`
  - Email: `budi@contoh.id` (atau `dewi@contoh.id`, `andi@contoh.id`)
  - Password: `customer123`

---

## 3. Cara Deploy ke GitHub Pages

1. Push seluruh isi folder `warung88` ke repository GitHub Anda.
2. Buka **Settings → Pages** di repository GitHub.
3. Pada **Source**, pilih branch utama (mis. `main`) dan folder `/ (root)`.
4. Simpan dan akses URL GitHub Pages Anda (`https://<username>.github.io/<nama-repo>/`).
