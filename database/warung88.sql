-- =====================================================================
-- DATABASE APLIKASI RESERVASI TEMPAT MAKAN: WARUNG 88
-- RDBMS: MySQL / MariaDB (XAMPP / phpMyAdmin)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS `warung88`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `warung88`;

-- Nonaktifkan foreign key check sementara saat drop/create ulang
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `pembayaran`;
DROP TABLE IF EXISTS `booking`;
DROP TABLE IF EXISTS `meja`;
DROP TABLE IF EXISTS `area`;
DROP TABLE IF EXISTS `customer`;
DROP TABLE IF EXISTS `admin`;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- 1. TABEL ADMIN
-- =====================================================================
CREATE TABLE `admin` (
  `id_admin` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_admin` VARCHAR(100) NOT NULL,
  `username` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('Super Admin', 'Admin', 'Kasir') NOT NULL DEFAULT 'Admin',
  PRIMARY KEY (`id_admin`),
  UNIQUE KEY `uq_admin_username` (`username`),
  UNIQUE KEY `uq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- 2. TABEL CUSTOMER
-- =====================================================================
CREATE TABLE `customer` (
  `id_customer` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_customer` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `no_telepon` VARCHAR(20) NOT NULL,
  `alamat` TEXT NOT NULL,
  `tanggal_daftar` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_customer`),
  UNIQUE KEY `uq_customer_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- 3. TABEL AREA
-- =====================================================================
CREATE TABLE `area` (
  `id_area` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_area` VARCHAR(100) NOT NULL,
  `deskripsi` TEXT NOT NULL,
  `kapasitas` INT(11) NOT NULL,
  `foto_area` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id_area`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- 4. TABEL MEJA
-- =====================================================================
CREATE TABLE `meja` (
  `id_meja` INT(11) NOT NULL AUTO_INCREMENT,
  `nomor_meja` VARCHAR(20) NOT NULL,
  `id_area` INT(11) NOT NULL,
  `kapasitas` INT(11) NOT NULL,
  `status` ENUM('Tersedia', 'Tidak Tersedia') NOT NULL DEFAULT 'Tersedia',
  PRIMARY KEY (`id_meja`),
  UNIQUE KEY `uq_area_nomor_meja` (`id_area`, `nomor_meja`),
  KEY `idx_meja_area` (`id_area`),
  CONSTRAINT `fk_meja_area`
    FOREIGN KEY (`id_area`) REFERENCES `area` (`id_area`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- 5. TABEL BOOKING
-- =====================================================================
CREATE TABLE `booking` (
  `id_booking` INT(11) NOT NULL AUTO_INCREMENT,
  `id_customer` INT(11) NOT NULL,
  `id_meja` INT(11) NOT NULL,
  `tanggal_booking` DATE NOT NULL,
  `jam_mulai` TIME NOT NULL,
  `jam_selesai` TIME NOT NULL,
  `jumlah_pengunjung` INT(11) NOT NULL,
  `catatan` TEXT DEFAULT NULL,
  `total_harga` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `status_booking` ENUM('Menunggu Pembayaran', 'Menunggu Konfirmasi', 'Dikonfirmasi', 'Selesai', 'Dibatalkan') NOT NULL DEFAULT 'Menunggu Pembayaran',
  PRIMARY KEY (`id_booking`),
  KEY `idx_booking_customer` (`id_customer`),
  KEY `idx_booking_meja_tanggal` (`id_meja`, `tanggal_booking`),
  CONSTRAINT `fk_booking_customer`
    FOREIGN KEY (`id_customer`) REFERENCES `customer` (`id_customer`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT `fk_booking_meja`
    FOREIGN KEY (`id_meja`) REFERENCES `meja` (`id_meja`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- 6. TABEL PEMBAYARAN
-- =====================================================================
CREATE TABLE `pembayaran` (
  `id_pembayaran` INT(11) NOT NULL AUTO_INCREMENT,
  `id_booking` INT(11) NOT NULL,
  `metode_pembayaran` ENUM('Transfer Bank', 'QRIS', 'E-Wallet', 'Pembayaran di tempat (Cash)') NOT NULL,
  `tanggal_pembayaran` DATETIME DEFAULT NULL,
  `jumlah_bayar` DECIMAL(12,2) NOT NULL,
  `bukti_pembayaran` VARCHAR(255) DEFAULT NULL,
  `status_pembayaran` ENUM('Belum Dibayar', 'Menunggu Konfirmasi', 'Berhasil Dibayar', 'Gagal', 'Dibatalkan') NOT NULL DEFAULT 'Belum Dibayar',
  `kode_transaksi` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id_pembayaran`),
  UNIQUE KEY `uq_pembayaran_kode` (`kode_transaksi`),
  KEY `idx_pembayaran_booking` (`id_booking`),
  CONSTRAINT `fk_pembayaran_booking`
    FOREIGN KEY (`id_booking`) REFERENCES `booking` (`id_booking`)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- DATA CONTOH (SEED DATA)
-- Catatan: Penanda __INIT_DEMO_*__ akan otomatis di-hash menggunakan
-- password_hash() PHP saat aplikasi pertama kali diakses / install.php.
-- Akun Pengujian:
--   Admin   : username = admin       | password = admin123
--   Kasir   : username = kasir88     | password = kasir123
--   Customer: email = budi@contoh.id | password = customer123
-- =====================================================================

INSERT INTO `admin` (`id_admin`, `nama_admin`, `username`, `email`, `password`, `role`) VALUES
(1, 'Raden Bagus Santoso', 'admin', 'admin@warung88.id', '__INIT_DEMO_ADMIN123__', 'Super Admin'),
(2, 'Siti Aminah', 'kasir88', 'kasir@warung88.id', '__INIT_DEMO_KASIR123__', 'Kasir');

INSERT INTO `customer` (`id_customer`, `nama_customer`, `email`, `password`, `no_telepon`, `alamat`, `tanggal_daftar`) VALUES
(1, 'Budi Hartono', 'budi@contoh.id', '__INIT_DEMO_CUSTOMER123__', '081234567890', 'Jl. Kaliurang KM 6, Sleman, Yogyakarta', '2026-11-20 09:30:00'),
(2, 'Dewi Lestari', 'dewi@contoh.id', '__INIT_DEMO_CUSTOMER123__', '082198765432', 'Jl. Prawirotaman No. 14, Yogyakarta', '2026-11-22 14:15:00'),
(3, 'Andi Wijaya', 'andi@contoh.id', '__INIT_DEMO_CUSTOMER123__', '085611223344', 'Jl. Gejayan No. 45, Depok, Sleman', '2026-11-25 18:05:00');

INSERT INTO `area` (`id_area`, `nama_area`, `deskripsi`, `kapasitas`, `foto_area`) VALUES
(1, 'Area Aula', 'Ruang makan utama berarsitektur pendopo joglo modern dengan meja dan kursi kayu jati pilihan, ukiran khas Jawa, serta alunan gamelan lembut. Cocok untuk makan keluarga maupun jamuan tamu.', 44, 'assets/images/area-aula.jpeg'),
(2, 'Area Lesehan', 'Area duduk santai tradisional di atas tikar anyaman alami dan bantal motif batik parang, dikelilingi sekat ukir kayu dan gemericik kolam taman indoor yang menenangkan.', 36, 'assets/images/area-lesehan.jpeg'),
(3, 'Area VIP', 'Ruang eksklusif lantai atas yang nyaman dan privat dengan dinding panel kayu hangat, pencahayaan lentera, serta meja dan kursi pilihan untuk acara spesial dan pertemuan privat.', 32, 'assets/images/area-vip.jpeg'),
(4, 'Area Outdoor', 'Area taman terbuka berumput hijau asri dengan meja dan bangku kayu solid, pepohonan rindang, dan lentera gantung. Cocok untuk bersantap santai di udara terbuka bersama keluarga maupun sahabat.', 28, 'assets/images/area-outdoor.jpeg');

-- Meja Area Aula (id_area = 1)
INSERT INTO `meja` (`id_meja`, `nomor_meja`, `id_area`, `kapasitas`, `status`) VALUES
(1, 'A-01', 1, 4, 'Tersedia'),
(2, 'A-02', 1, 4, 'Tersedia'),
(3, 'A-03', 1, 4, 'Tersedia'),
(4, 'A-04', 1, 6, 'Tersedia'),
(5, 'A-05', 1, 6, 'Tersedia'),
(6, 'A-06', 1, 6, 'Tersedia'),
(7, 'A-07', 1, 8, 'Tersedia'),
(8, 'A-08', 1, 6, 'Tidak Tersedia');

-- Tempat Duduk Area Lesehan (id_area = 2)
INSERT INTO `meja` (`id_meja`, `nomor_meja`, `id_area`, `kapasitas`, `status`) VALUES
(9,  'L-01', 2, 4, 'Tersedia'),
(10, 'L-02', 2, 4, 'Tersedia'),
(11, 'L-03', 2, 6, 'Tersedia'),
(12, 'L-04', 2, 6, 'Tersedia'),
(13, 'L-05', 2, 8, 'Tersedia'),
(14, 'L-06', 2, 8, 'Tersedia');

-- Meja Area VIP (id_area = 3)
INSERT INTO `meja` (`id_meja`, `nomor_meja`, `id_area`, `kapasitas`, `status`) VALUES
(15, 'V-01', 3, 4, 'Tersedia'),
(16, 'V-02', 3, 4, 'Tersedia'),
(17, 'V-03', 3, 6, 'Tersedia'),
(18, 'V-04', 3, 8, 'Tersedia'),
(19, 'V-05', 3, 10, 'Tersedia');

-- Meja Area Outdoor (id_area = 4)
INSERT INTO `meja` (`id_meja`, `nomor_meja`, `id_area`, `kapasitas`, `status`) VALUES
(20, 'O-01', 4, 4, 'Tersedia'),
(21, 'O-02', 4, 4, 'Tersedia'),
(22, 'O-03', 4, 6, 'Tersedia'),
(23, 'O-04', 4, 6, 'Tersedia'),
(24, 'O-05', 4, 8, 'Tersedia');

-- Booking Contoh (gunakan tanggal dinamis sekitar hari ini agar mudah dilihat di denah)
INSERT INTO `booking` (`id_booking`, `id_customer`, `id_meja`, `tanggal_booking`, `jam_mulai`, `jam_selesai`, `jumlah_pengunjung`, `catatan`, `total_harga`, `status_booking`) VALUES
(1, 1, 2, CURDATE(), '18:00:00', '20:00:00', 4, 'Mohon disiapkan kursi bayi 1 buah', 50000.00, 'Dikonfirmasi'),
(2, 2, 11, CURDATE(), '19:00:00', '21:00:00', 5, 'Acara ulang tahun keluarga kecil', 75000.00, 'Menunggu Konfirmasi'),
(3, 3, 17, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '19:00:00', '21:30:00', 6, 'Meja dekat lentera pemandangan kota', 150000.00, 'Menunggu Pembayaran');

INSERT INTO `pembayaran` (`id_pembayaran`, `id_booking`, `metode_pembayaran`, `tanggal_pembayaran`, `jumlah_bayar`, `bukti_pembayaran`, `status_pembayaran`, `kode_transaksi`) VALUES
(1, 1, 'Transfer Bank', NOW(), 50000.00, NULL, 'Berhasil Dibayar', 'TRX-W88-2026-0001'),
(2, 2, 'QRIS', NOW(), 75000.00, NULL, 'Menunggu Konfirmasi', 'TRX-W88-2026-0002'),
(3, 3, 'E-Wallet', NULL, 150000.00, NULL, 'Belum Dibayar', 'TRX-W88-2026-0003');
