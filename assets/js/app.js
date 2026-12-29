/**
 * WARUNG 88 — Static Client-Side Data Store & Helpers (GitHub Pages Ready)
 * Menggantikan backend PHP + MySQL dengan penyimpanan localStorage terstruktur.
 */
(function (global) {
    'use strict';

    const DB_KEY = 'w88_static_db_v1';
    const SESSION_KEY = 'w88_static_session_v1';
    // Ubah nomor WhatsApp default di sini jika ingin mengganti secara permanen di seluruh perangkat
    const DEFAULT_WA_NUMBER = '+62 831-7612-3107';

    function localDateStr(offsetDays = 0) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function nowDateTimeStr() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
    }

    function createSeedDb() {
        const today = localDateStr(0);
        const tomorrow = localDateStr(1);
        const now = nowDateTimeStr();

        return {
            admins: [
                { id_admin: 1, nama_admin: 'Raden Bagus Santoso', username: 'admin', email: 'admin@warung88.id', password: 'wr88admin@kasir', role: 'Super Admin' },
                { id_admin: 2, nama_admin: 'Siti Aminah', username: 'kasir88', email: 'kasir@warung88.id', password: 'kasir123', role: 'Kasir' },
            ],
            customers: [
                { id_customer: 1, nama_customer: 'Budi Hartono', email: 'budi@contoh.id', password: 'customer123', no_telepon: '081234567890', alamat: 'Jl. Kaliurang KM 6, Sleman, Yogyakarta', tanggal_daftar: '2026-11-20 09:30:00' },
                { id_customer: 2, nama_customer: 'Dewi Lestari', email: 'dewi@contoh.id', password: 'customer123', no_telepon: '082198765432', alamat: 'Jl. Prawirotaman No. 14, Yogyakarta', tanggal_daftar: '2026-11-22 14:15:00' },
                { id_customer: 3, nama_customer: 'Andi Wijaya', email: 'andi@contoh.id', password: 'customer123', no_telepon: '085611223344', alamat: 'Jl. Gejayan No. 45, Depok, Sleman', tanggal_daftar: '2026-11-25 18:05:00' },
            ],
            areas: [
                {
                    id_area: 1,
                    nama_area: 'Area Aula',
                    deskripsi: 'Ruang makan utama berarsitektur pendopo joglo modern dengan meja dan kursi kayu jati pilihan, ukiran khas Jawa, serta alunan gamelan lembut. Cocok untuk makan keluarga maupun jamuan tamu.',
                    kapasitas: 44,
                    foto_area: 'assets/images/area-aula.jpeg',
                },
                {
                    id_area: 2,
                    nama_area: 'Area Lesehan',
                    deskripsi: 'Area duduk santai tradisional di atas tikar anyaman alami dan bantal motif batik parang, dikelilingi sekat ukir kayu dan gemericik kolam taman indoor yang menenangkan.',
                    kapasitas: 36,
                    foto_area: 'assets/images/area-lesehan.jpeg',
                },
                {
                    id_area: 3,
                    nama_area: 'Area VIP',
                    deskripsi: 'Ruang eksklusif lantai atas yang nyaman dan privat dengan dinding panel kayu hangat, pencahayaan lentera, serta meja dan kursi pilihan untuk acara spesial dan pertemuan privat.',
                    kapasitas: 32,
                    foto_area: 'assets/images/area-vip.jpeg',
                },
                {
                    id_area: 4,
                    nama_area: 'Area Outdoor',
                    deskripsi: 'Area taman terbuka berumput hijau asri dengan meja dan bangku kayu solid, pepohonan rindang, dan lentera gantung. Cocok untuk bersantap santai di udara terbuka bersama keluarga maupun sahabat.',
                    kapasitas: 28,
                    foto_area: 'assets/images/area-outdoor.jpeg',
                },
            ],
            meja: [
                { id_meja: 1, nomor_meja: 'A-01', id_area: 1, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 2, nomor_meja: 'A-02', id_area: 1, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 3, nomor_meja: 'A-03', id_area: 1, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 4, nomor_meja: 'A-04', id_area: 1, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 5, nomor_meja: 'A-05', id_area: 1, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 6, nomor_meja: 'A-06', id_area: 1, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 7, nomor_meja: 'A-07', id_area: 1, kapasitas: 8, status: 'Tersedia' },
                { id_meja: 8, nomor_meja: 'A-08', id_area: 1, kapasitas: 6, status: 'Tidak Tersedia' },
                { id_meja: 9, nomor_meja: 'L-01', id_area: 2, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 10, nomor_meja: 'L-02', id_area: 2, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 11, nomor_meja: 'L-03', id_area: 2, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 12, nomor_meja: 'L-04', id_area: 2, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 13, nomor_meja: 'L-05', id_area: 2, kapasitas: 8, status: 'Tersedia' },
                { id_meja: 14, nomor_meja: 'L-06', id_area: 2, kapasitas: 8, status: 'Tersedia' },
                { id_meja: 15, nomor_meja: 'V-01', id_area: 3, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 16, nomor_meja: 'V-02', id_area: 3, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 17, nomor_meja: 'V-03', id_area: 3, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 18, nomor_meja: 'V-04', id_area: 3, kapasitas: 8, status: 'Tersedia' },
                { id_meja: 19, nomor_meja: 'V-05', id_area: 3, kapasitas: 10, status: 'Tersedia' },
                { id_meja: 20, nomor_meja: 'O-01', id_area: 4, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 21, nomor_meja: 'O-02', id_area: 4, kapasitas: 4, status: 'Tersedia' },
                { id_meja: 22, nomor_meja: 'O-03', id_area: 4, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 23, nomor_meja: 'O-04', id_area: 4, kapasitas: 6, status: 'Tersedia' },
                { id_meja: 24, nomor_meja: 'O-05', id_area: 4, kapasitas: 8, status: 'Tersedia' },
            ],
            bookings: [
                {
                    id_booking: 1,
                    id_customer: 1,
                    id_meja: 2,
                    tanggal_booking: today,
                    jam_mulai: '18:00:00',
                    jam_selesai: '20:00:00',
                    jumlah_pengunjung: 4,
                    catatan: 'Mohon disiapkan kursi bayi 1 buah',
                    total_harga: 100000,
                    status_booking: 'Dikonfirmasi',
                },
                {
                    id_booking: 2,
                    id_customer: 2,
                    id_meja: 11,
                    tanggal_booking: today,
                    jam_mulai: '19:00:00',
                    jam_selesai: '21:00:00',
                    jumlah_pengunjung: 5,
                    catatan: 'Acara ulang tahun keluarga kecil',
                    total_harga: 100000,
                    status_booking: 'Menunggu Konfirmasi',
                },
                {
                    id_booking: 3,
                    id_customer: 3,
                    id_meja: 17,
                    tanggal_booking: tomorrow,
                    jam_mulai: '19:00:00',
                    jam_selesai: '21:30:00',
                    jumlah_pengunjung: 6,
                    catatan: 'Meja dekat lentera pemandangan kota',
                    total_harga: 100000,
                    status_booking: 'Menunggu Pembayaran',
                },
            ],
            pembayaran: [
                {
                    id_pembayaran: 1,
                    id_booking: 1,
                    metode_pembayaran: 'Transfer Bank',
                    tanggal_pembayaran: now,
                    jumlah_bayar: 100000,
                    bukti_pembayaran: null,
                    status_pembayaran: 'Berhasil Dibayar',
                    kode_transaksi: 'TRX-W88-2026-0001',
                },
                {
                    id_pembayaran: 2,
                    id_booking: 2,
                    metode_pembayaran: 'QRIS',
                    tanggal_pembayaran: now,
                    jumlah_bayar: 100000,
                    bukti_pembayaran: null,
                    status_pembayaran: 'Menunggu Konfirmasi',
                    kode_transaksi: 'TRX-W88-2026-0002',
                },
                {
                    id_pembayaran: 3,
                    id_booking: 3,
                    metode_pembayaran: 'E-Wallet',
                    tanggal_pembayaran: null,
                    jumlah_bayar: 100000,
                    bukti_pembayaran: null,
                    status_pembayaran: 'Belum Dibayar',
                    kode_transaksi: 'TRX-W88-2026-0003',
                },
            ],
            settings: {
                whatsapp: DEFAULT_WA_NUMBER,
            },
        };
    }

    function getDb() {
        try {
            const raw = localStorage.getItem(DB_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.areas) && Array.isArray(parsed.meja)) {
                    let changed = false;
                    if (Array.isArray(parsed.admins)) {
                        const adminRec = parsed.admins.find(a => a.username === 'admin' && a.password === 'admin123');
                        if (adminRec) {
                            adminRec.password = 'wr88admin@kasir';
                            changed = true;
                        }
                    }
                    if (!parsed.settings || !parsed.settings.whatsapp || parsed.settings.whatsapp === '0812-8888-0088') {
                        parsed.settings = { whatsapp: DEFAULT_WA_NUMBER };
                        changed = true;
                    }
                    if (changed) saveDb(parsed);
                    return parsed;
                }
            }
        } catch (e) {
            // Fallback ke seed data
        }
        const seed = createSeedDb();
        saveDb(seed);
        return seed;
    }

    function saveDb(db) {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    }

    function resetDb() {
        const seed = createSeedDb();
        saveDb(seed);
        return seed;
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            if (raw) return JSON.parse(raw) || {};
        } catch (e) {
            // ignore
        }
        return {};
    }

    function saveSession(sess) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(sess || {}));
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    function formatRupiah(amount) {
        const num = Math.round(Number(amount) || 0);
        return 'Rp ' + num.toLocaleString('id-ID');
    }

    function formatKodeBooking(idBooking, tanggalBooking) {
        let ymd = localDateStr(0).replace(/-/g, '');
        if (tanggalBooking && /^\d{4}-\d{2}-\d{2}/.test(tanggalBooking)) {
            ymd = tanggalBooking.slice(0, 10).replace(/-/g, '');
        }
        return `W88-${ymd}-${String(idBooking).padStart(4, '0')}`;
    }

    function formatTanggalIndo(dateStr, withTime = false) {
        if (!dateStr) return '-';
        const bulan = [
            '', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
        ];
        const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2}))?/);
        if (!match) return String(dateStr);
        const y = match[1];
        const m = parseInt(match[2], 10);
        const d = parseInt(match[3], 10);
        let res = `${d} ${bulan[m] || ''} ${y}`;
        if (withTime && match[4] && match[5]) {
            res += ` ${match[4]}:${match[5]} WIB`;
        }
        return res;
    }

    function getHargaReservasiArea(namaArea, kapasitasMeja = 4) {
        return 100000;
    }

    function getAreaLandmark(namaArea) {
        const lower = String(namaArea || '').toLowerCase();
        if (lower.includes('aula')) {
            return 'Panggung Gamelan & Pendopo Tengah (Bagian Depan Aula)';
        }
        if (lower.includes('lesehan')) {
            return 'Taman Kolam Ikan Koi & Sekat Ukiran Jawa (Teras Lesehan)';
        }
        if (lower.includes('outdoor')) {
            return 'Taman Terbuka & Teras Kayu Warung 88 (Area Outdoor)';
        }
        if (lower.includes('rooftop') || lower.includes('vip')) {
            return 'Ruang Eksklusif Lantai Atas & Lounge Lentera VIP';
        }
        return 'Pintu Masuk Utama & Kasir Pendopo';
    }

    function resolveImageUrl(path, prefix = '') {
        if (!path) return `${prefix}assets/images/area-aula.jpeg`;
        const p = String(path);
        if (/^(data:|https?:|blob:)/i.test(p)) return p;
        const clean = p.replace(/^\/+/, '');
        if (clean.startsWith('assets/') || clean.startsWith('uploads/')) {
            return prefix + clean;
        }
        return `${prefix}assets/images/${clean}`;
    }

    function badgeStatusBooking(status) {
        const map = {
            'Menunggu Pembayaran': 'warning text-dark',
            'Menunggu Konfirmasi': 'info text-dark',
            'Dikonfirmasi': 'success',
            'Selesai': 'primary',
            'Dibatalkan': 'danger',
        };
        const cls = map[status] || 'secondary';
        return `<span class="badge bg-${cls}">${escapeHtml(status)}</span>`;
    }

    function badgeStatusPembayaran(status) {
        const map = {
            'Belum Dibayar': 'secondary',
            'Menunggu Konfirmasi': 'warning text-dark',
            'Berhasil Dibayar': 'success',
            'Gagal': 'danger',
            'Dibatalkan': 'dark',
        };
        const cls = map[status] || 'secondary';
        return `<span class="badge bg-${cls}">${escapeHtml(status)}</span>`;
    }

    function setFlash(type, message) {
        const sess = getSession();
        sess.flash = { type, message };
        saveSession(sess);
    }

    function consumeFlash() {
        const sess = getSession();
        const flash = sess.flash || null;
        if (flash) {
            delete sess.flash;
            saveSession(sess);
        }
        return flash;
    }

    function renderFlash(container) {
        const el = typeof container === 'string' ? document.getElementById(container) : container;
        if (!el) return;
        const flash = consumeFlash();
        if (!flash) {
            el.innerHTML = '';
            return;
        }
        const type = flash.type === 'error' ? 'danger' : flash.type;
        el.innerHTML = `
            <div class="alert alert-${escapeHtml(type)} alert-dismissible fade show shadow-sm" role="alert">
                ${escapeHtml(flash.message)}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup"></button>
            </div>
        `;
    }

    function showInlineAlert(container, type, messageOrItems) {
        const el = typeof container === 'string' ? document.getElementById(container) : container;
        if (!el) return;
        if (!messageOrItems || (Array.isArray(messageOrItems) && !messageOrItems.length)) {
            el.innerHTML = '';
            return;
        }
        if (Array.isArray(messageOrItems)) {
            const list = messageOrItems.map(m => `<li>${escapeHtml(m)}</li>`).join('');
            el.innerHTML = `<div class="alert alert-${escapeHtml(type)} small"><ul class="mb-0 ps-3">${list}</ul></div>`;
        } else {
            el.innerHTML = `<div class="alert alert-${escapeHtml(type)} small">${escapeHtml(messageOrItems)}</div>`;
        }
    }

    function getCurrentCustomer() {
        const sess = getSession();
        if (!sess.customer_id) return null;
        const db = getDb();
        return db.customers.find(c => Number(c.id_customer) === Number(sess.customer_id)) || null;
    }

    function getCurrentAdmin() {
        const sess = getSession();
        if (!sess.admin_id) return null;
        const db = getDb();
        return db.admins.find(a => Number(a.id_admin) === Number(sess.admin_id)) || null;
    }

    function loginCustomer(email, password) {
        const db = getDb();
        const cust = db.customers.find(c => c.email.toLowerCase() === String(email || '').trim().toLowerCase());
        if (!cust || cust.password !== password) {
            return { success: false, message: 'Email atau password tidak sesuai.' };
        }
        const sess = getSession();
        sess.customer_id = cust.id_customer;
        sess.customer_nama = cust.nama_customer;
        sess.customer_email = cust.email;
        saveSession(sess);
        return { success: true, customer: cust };
    }

    function logoutCustomer(redirectUrl = 'login.html') {
        const sess = getSession();
        delete sess.customer_id;
        delete sess.customer_nama;
        delete sess.customer_email;
        saveSession(sess);
        setFlash('info', 'Anda telah keluar dari akun customer.');
        window.location.href = redirectUrl;
    }

    function loginAdmin(identity, password) {
        const db = getDb();
        const idNorm = String(identity || '').trim().toLowerCase();
        const admin = db.admins.find(a => a.username.toLowerCase() === idNorm || a.email.toLowerCase() === idNorm);
        if (!admin || admin.password !== password) {
            return { success: false, message: 'Username/email atau password admin salah.' };
        }
        const sess = getSession();
        sess.admin_id = admin.id_admin;
        sess.admin_nama = admin.nama_admin;
        sess.admin_role = admin.role;
        saveSession(sess);
        return { success: true, admin };
    }

    function logoutAdmin(redirectUrl = 'login.html') {
        const sess = getSession();
        delete sess.admin_id;
        delete sess.admin_nama;
        delete sess.admin_role;
        saveSession(sess);
        setFlash('info', 'Anda telah logout dari Panel Admin.');
        window.location.href = redirectUrl;
    }

    function requireCustomerLogin(prefix = '', redirectUrl = '') {
        const cust = getCurrentCustomer();
        if (!cust) {
            setFlash('warning', 'Silakan login terlebih dahulu untuk melanjutkan reservasi.');
            const target = redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : '';
            window.location.href = `${prefix}login.html${target}`;
            return null;
        }
        return cust;
    }

    function requireAdminLogin(loginUrl = 'login.html') {
        const admin = getCurrentAdmin();
        if (!admin) {
            setFlash('warning', 'Silakan login sebagai Admin terlebih dahulu.');
            window.location.href = loginUrl;
            return null;
        }
        return admin;
    }

    function syncPublicNavbar(prefix = '', authContainerId = 'navAuthArea') {
        const container = document.getElementById(authContainerId);
        if (!container) return;
        const cust = getCurrentCustomer();
        const admin = getCurrentAdmin();

        if (cust) {
            container.innerHTML = `
                <a href="${prefix}customer/index.html" class="btn btn-sm btn-w88">
                    <i class="bi bi-person-circle me-1"></i> ${escapeHtml(cust.nama_customer)}
                </a>
                <button type="button" id="btnNavLogoutCust" class="btn btn-sm btn-outline-light rounded-3">Logout</button>
            `;
            document.getElementById('btnNavLogoutCust')?.addEventListener('click', () => {
                logoutCustomer(`${prefix}login.html`);
            });
        } else if (admin) {
            container.innerHTML = `
                <a href="${prefix}admin/index.html" class="btn btn-sm btn-w88">
                    <i class="bi bi-shield-lock me-1"></i> Admin Panel
                </a>
            `;
        } else {
            container.innerHTML = `
                <a href="${prefix}login.html" class="btn btn-sm btn-outline-light rounded-3 px-3">Login</a>
                <a href="${prefix}register.html" class="btn btn-sm btn-w88 px-3">Daftar</a>
            `;
        }
    }

    function syncAdminHeader() {
        const admin = requireAdminLogin('login.html');
        if (!admin) return null;
        const infoEl = document.getElementById('adminNavUser');
        if (infoEl) {
            infoEl.innerHTML = `<i class="bi bi-person-badge text-warning me-1"></i> ${escapeHtml(admin.nama_admin)} (${escapeHtml(admin.role)})`;
        }
        document.getElementById('btnAdminLogout')?.addEventListener('click', (e) => {
            e.preventDefault();
            logoutAdmin('login.html');
        });
        renderFlash('adminFlash');
        return admin;
    }

    function syncCustomerSidebar(prefix = '../') {
        const cust = requireCustomerLogin(prefix, `${prefix === '../' ? 'customer/' : ''}${window.location.pathname.split('/').pop() || 'index.html'}`);
        if (!cust) return null;
        const initialEl = document.getElementById('sidebarCustInitial');
        const nameEl = document.getElementById('sidebarCustName');
        const emailEl = document.getElementById('sidebarCustEmail');
        if (initialEl) initialEl.textContent = (cust.nama_customer || 'C').trim().charAt(0).toUpperCase();
        if (nameEl) nameEl.textContent = cust.nama_customer;
        if (emailEl) emailEl.textContent = cust.email;
        document.getElementById('btnSidebarLogout')?.addEventListener('click', (e) => {
            e.preventDefault();
            logoutCustomer(`${prefix}login.html`);
        });
        return cust;
    }

    function normalizeTime(t) {
        if (!t) return '';
        return String(t).slice(0, 5);
    }

    function canCombineTables(namaArea) {
        const lower = String(namaArea || '').toLowerCase();
        return lower.includes('aula') || lower.includes('lesehan') || lower.includes('vip') || lower.includes('rooftop');
    }

    function getBookingMejaIds(booking) {
        if (!booking) return [];
        if (Array.isArray(booking.id_meja_list) && booking.id_meja_list.length) {
            return booking.id_meja_list.map(id => Number(id)).filter(id => id > 0);
        }
        const single = Number(booking.id_meja);
        return single > 0 ? [single] : [];
    }

    function isMejaAvailable(idMeja, tanggal, jamMulai, jamSelesai, ignoreBookingId = null) {
        const db = getDb();
        const targetId = Number(idMeja);
        const meja = db.meja.find(m => Number(m.id_meja) === targetId);
        if (!meja || meja.status !== 'Tersedia') return false;

        const mStart = normalizeTime(jamMulai);
        const mEnd = normalizeTime(jamSelesai);
        const clash = db.bookings.some(b => {
            if (!getBookingMejaIds(b).includes(targetId)) return false;
            if (ignoreBookingId !== null && Number(b.id_booking) === Number(ignoreBookingId)) return false;
            if (b.tanggal_booking !== tanggal) return false;
            if (b.status_booking === 'Dibatalkan' || b.status_booking === 'Selesai') return false;
            const bStart = normalizeTime(b.jam_mulai);
            const bEnd = normalizeTime(b.jam_selesai);
            return mStart < bEnd && mEnd > bStart;
        });
        return !clash;
    }

    function getMejaWithAvailability(idArea, tanggal, jamMulai, jamSelesai) {
        const db = getDb();
        const area = db.areas.find(a => Number(a.id_area) === Number(idArea));
        if (!area) {
            return { success: false, message: 'Area tidak ditemukan.' };
        }
        if (!tanggal || !jamMulai || !jamSelesai) {
            return { success: false, message: 'Parameter area, tanggal, dan jam wajib diisi.' };
        }
        if (normalizeTime(jamSelesai) <= normalizeTime(jamMulai)) {
            return { success: false, message: 'Jam selesai harus lebih besar dari jam mulai.' };
        }

        const mStart = normalizeTime(jamMulai);
        const mEnd = normalizeTime(jamSelesai);
        const mejaList = db.meja
            .filter(m => Number(m.id_area) === Number(idArea))
            .sort((a, b) => a.nomor_meja.localeCompare(b.nomor_meja))
            .map(m => {
                const mejaId = Number(m.id_meja);
                const bentrok = db.bookings.filter(b => {
                    if (!getBookingMejaIds(b).includes(mejaId)) return false;
                    if (b.tanggal_booking !== tanggal) return false;
                    if (b.status_booking === 'Dibatalkan' || b.status_booking === 'Selesai') return false;
                    return mStart < normalizeTime(b.jam_selesai) && mEnd > normalizeTime(b.jam_mulai);
                }).length;

                let statusVisual = 'tersedia';
                if (m.status !== 'Tersedia') {
                    statusVisual = 'tidak_tersedia';
                } else if (bentrok > 0) {
                    statusVisual = 'dibooking';
                }

                return {
                    ...m,
                    jumlah_bentrok: bentrok,
                    status_visual: statusVisual,
                    harga_reservasi: getHargaReservasiArea(area.nama_area, m.kapasitas),
                };
            });

        return {
            success: true,
            area,
            can_combine: canCombineTables(area.nama_area),
            landmark: getAreaLandmark(area.nama_area),
            meja: mejaList,
        };
    }

    function getEnrichedBookings() {
        const db = getDb();
        return db.bookings.map(b => {
            const cust = db.customers.find(c => Number(c.id_customer) === Number(b.id_customer)) || {};
            const mejaIds = getBookingMejaIds(b);
            const mejaList = mejaIds
                .map(id => db.meja.find(m => Number(m.id_meja) === id))
                .filter(Boolean);
            const primaryMeja = mejaList[0] || {};
            const area = db.areas.find(a => Number(a.id_area) === Number(primaryMeja.id_area)) || {};
            const pay = db.pembayaran.find(p => Number(p.id_booking) === Number(b.id_booking)) || null;
            const totalKap = mejaList.reduce((sum, m) => sum + (Number(m.kapasitas) || 0), 0);
            const nomorMeja = mejaList.length ? mejaList.map(m => m.nomor_meja).join(', ') : '-';
            return {
                ...b,
                id_meja_list: mejaIds,
                jumlah_meja: mejaList.length,
                nama_customer: cust.nama_customer || '-',
                email: cust.email || '-',
                no_telepon: cust.no_telepon || '-',
                alamat: cust.alamat || '-',
                nomor_meja: nomorMeja,
                kapasitas_meja: totalKap,
                id_area: area.id_area || 0,
                nama_area: area.nama_area || '-',
                id_pembayaran: pay ? pay.id_pembayaran : null,
                metode_pembayaran: pay ? pay.metode_pembayaran : null,
                tanggal_pembayaran: pay ? pay.tanggal_pembayaran : null,
                jumlah_bayar: pay ? pay.jumlah_bayar : b.total_harga,
                bukti_pembayaran: pay ? pay.bukti_pembayaran : null,
                status_pembayaran: pay ? pay.status_pembayaran : 'Belum Dibayar',
                kode_transaksi: pay ? pay.kode_transaksi : '-',
            };
        });
    }

    function nextId(arr, key) {
        return arr.reduce((max, item) => Math.max(max, Number(item[key]) || 0), 0) + 1;
    }

    function readImageAsDataUrl(file) {
        return new Promise((resolve, reject) => {
            if (!file) {
                reject(new Error('Tidak ada file yang dipilih.'));
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                reject(new Error('Ukuran file maksimal 2 MB.'));
                return;
            }
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                reject(new Error('Format file harus JPG, JPEG, PNG, atau WEBP.'));
                return;
            }
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
            reader.readAsDataURL(file);
        });
    }

    function getQueryParam(name) {
        return new URLSearchParams(window.location.search).get(name);
    }

    function normalizeWaNumber(raw) {
        let digits = String(raw || '').replace(/\D/g, '');
        if (!digits) return '';
        if (digits.startsWith('0')) {
            digits = '62' + digits.slice(1);
        } else if (digits.startsWith('8')) {
            digits = '62' + digits;
        }
        return digits;
    }

    function getWhatsappConfig() {
        const db = getDb();
        const display = (db.settings && db.settings.whatsapp) ? String(db.settings.whatsapp).trim() : DEFAULT_WA_NUMBER;
        const digits = normalizeWaNumber(display) || normalizeWaNumber(DEFAULT_WA_NUMBER);
        const text = encodeURIComponent('Halo Warung 88, saya ingin bertanya mengenai reservasi meja.');
        return {
            display,
            digits,
            url: `https://wa.me/${digits}?text=${text}`,
        };
    }

    function setWhatsappNumber(newNumber) {
        const display = String(newNumber || '').trim();
        const digits = normalizeWaNumber(display);
        if (!/^62\d{8,14}$/.test(digits)) {
            return { success: false, message: 'Nomor WhatsApp tidak valid. Gunakan format nomor Indonesia, misal +62 831-7612-3107 atau 083176123107.' };
        }
        const db = getDb();
        db.settings = db.settings || {};
        db.settings.whatsapp = display;
        saveDb(db);
        syncContactInfo();
        return { success: true, config: getWhatsappConfig() };
    }

    function resetWhatsappNumber() {
        const db = getDb();
        db.settings = db.settings || {};
        db.settings.whatsapp = DEFAULT_WA_NUMBER;
        saveDb(db);
        syncContactInfo();
        return getWhatsappConfig();
    }

    function syncContactInfo() {
        const cfg = getWhatsappConfig();
        document.querySelectorAll('.w88-wa-link').forEach(el => {
            el.href = cfg.url;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
        });
        document.querySelectorAll('.w88-wa-number').forEach(el => {
            el.textContent = cfg.display;
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        syncContactInfo();
    });

    global.W88 = {
        DEFAULT_WA_NUMBER,
        localDateStr,
        nowDateTimeStr,
        getDb,
        saveDb,
        resetDb,
        getSession,
        saveSession,
        escapeHtml,
        formatRupiah,
        formatKodeBooking,
        formatTanggalIndo,
        getHargaReservasiArea,
        getAreaLandmark,
        resolveImageUrl,
        badgeStatusBooking,
        badgeStatusPembayaran,
        setFlash,
        renderFlash,
        showInlineAlert,
        getCurrentCustomer,
        getCurrentAdmin,
        loginCustomer,
        logoutCustomer,
        loginAdmin,
        logoutAdmin,
        requireCustomerLogin,
        requireAdminLogin,
        syncPublicNavbar,
        syncAdminHeader,
        syncCustomerSidebar,
        canCombineTables,
        getBookingMejaIds,
        isMejaAvailable,
        getMejaWithAvailability,
        getEnrichedBookings,
        nextId,
        readImageAsDataUrl,
        getQueryParam,
        normalizeWaNumber,
        getWhatsappConfig,
        setWhatsappNumber,
        resetWhatsappNumber,
        syncContactInfo,
    };
})(window);
