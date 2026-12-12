/**
 * Komponen Denah Tempat Duduk (Seat Layout) Interaktif - WARUNG 88
 * Mengambil data ketersediaan meja secara real-time berdasarkan area, tanggal, dan jam.
 */
class Warung88SeatLayout {
    constructor(options) {
        this.apiUrl = options.apiUrl;
        this.container = document.getElementById(options.containerId);
        this.landmarkEl = document.getElementById(options.landmarkId);
        this.selectedInput = document.getElementById(options.selectedInputId);
        this.summaryEl = document.getElementById(options.summaryId);
        this.priceEl = document.getElementById(options.priceId);
        this.guestInput = document.getElementById(options.guestInputId);
        this.onSelect = options.onSelect || null;
        this.selectedMejaId = options.initialMejaId ? String(options.initialMejaId) : '';
        this.mejaList = [];
    }

    async load(idArea, tanggal, jamMulai, jamSelesai) {
        if (!this.container) return;
        if (!idArea || !tanggal || !jamMulai || !jamSelesai) {
            this.container.innerHTML = '<div class="text-muted text-center py-4">Pilih area, tanggal, dan jam booking untuk melihat denah meja.</div>';
            return;
        }

        this.container.innerHTML = '<div class="text-center py-4"><div class="spinner-border text-warning" role="status"></div><div class="small mt-2 text-muted">Memeriksa ketersediaan meja...</div></div>';

        const params = new URLSearchParams({
            id_area: idArea,
            tanggal: tanggal,
            jam_mulai: jamMulai,
            jam_selesai: jamSelesai
        });

        try {
            let data;
            if (window.W88 && typeof window.W88.getMejaWithAvailability === 'function') {
                data = window.W88.getMejaWithAvailability(idArea, tanggal, jamMulai, jamSelesai);
            } else {
                const res = await fetch(`${this.apiUrl}?${params.toString()}`);
                data = await res.json();
            }

            if (!data.success) {
                this.container.innerHTML = `<div class="alert alert-warning mb-0">${data.message || 'Gagal memuat denah.'}</div>`;
                return;
            }

            this.mejaList = data.meja || [];
            if (this.landmarkEl) {
                this.landmarkEl.textContent = data.landmark || 'Area Makan Warung 88';
            }
            this.render(data.area);
        } catch (err) {
            this.container.innerHTML = '<div class="alert alert-danger mb-0">Terjadi kesalahan saat memuat denah meja.</div>';
        }
    }

    render(areaInfo) {
        if (!this.mejaList.length) {
            this.container.innerHTML = '<div class="text-muted text-center py-4">Belum ada meja pada area ini.</div>';
            return;
        }

        // Cek apakah meja yang sebelumnya dipilih masih tersedia
        const stillAvailable = this.mejaList.find(
            m => String(m.id_meja) === this.selectedMejaId && m.status_visual === 'tersedia'
        );
        if (!stillAvailable) {
            this.selectedMejaId = '';
            if (this.selectedInput) this.selectedInput.value = '';
        }

        const grid = document.createElement('div');
        grid.className = 'seat-grid';

        this.mejaList.forEach(meja => {
            const isSelected = String(meja.id_meja) === this.selectedMejaId;
            const visualClass = isSelected ? 'status-dipilih' : `status-${meja.status_visual}`;
            const statusLabelMap = {
                'tersedia': 'Tersedia',
                'dibooking': 'Sudah Dibooking',
                'tidak_tersedia': 'Tidak Tersedia'
            };
            const label = isSelected ? 'Sedang Dipilih' : (statusLabelMap[meja.status_visual] || 'Tidak Tersedia');

            const tile = document.createElement('div');
            tile.className = `seat-tile ${visualClass}`;
            tile.dataset.idMeja = meja.id_meja;

            let dotsHtml = '';
            const dotCount = Math.min(Number(meja.kapasitas) || 4, 10);
            for (let i = 0; i < dotCount; i++) {
                dotsHtml += '<span class="chair-dot"></span>';
            }

            tile.innerHTML = `
                <div class="seat-number">${this.escapeHtml(meja.nomor_meja)}</div>
                <div class="seat-chairs-visual" title="Kapasitas ${meja.kapasitas} orang">${dotsHtml}</div>
                <div class="small fw-semibold"><i class="bi bi-people-fill me-1"></i>${meja.kapasitas} Orang</div>
                <div class="badge mt-1 ${isSelected ? 'bg-warning text-dark' : (meja.status_visual === 'tersedia' ? 'bg-success' : (meja.status_visual === 'dibooking' ? 'bg-danger' : 'bg-secondary'))}">${label}</div>
            `;

            if (meja.status_visual === 'tersedia') {
                tile.addEventListener('click', () => this.selectMeja(meja, areaInfo));
            }
            grid.appendChild(tile);
        });

        this.container.innerHTML = '';
        this.container.appendChild(grid);

        if (stillAvailable) {
            this.updateSummary(stillAvailable, areaInfo);
        } else {
            this.clearSummary();
        }
    }

    selectMeja(meja, areaInfo) {
        this.selectedMejaId = String(meja.id_meja);
        if (this.selectedInput) {
            this.selectedInput.value = this.selectedMejaId;
        }
        if (this.guestInput && Number(this.guestInput.value) > Number(meja.kapasitas)) {
            this.guestInput.value = meja.kapasitas;
        }
        if (this.guestInput) {
            this.guestInput.max = meja.kapasitas;
        }
        this.render(areaInfo);
        this.updateSummary(meja, areaInfo);

        if (typeof this.onSelect === 'function') {
            this.onSelect(meja, areaInfo);
        }
    }

    updateSummary(meja, areaInfo) {
        if (this.summaryEl) {
            this.summaryEl.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <span class="badge bg-warning text-dark me-1">Dipilih</span>
                        <strong>${this.escapeHtml(areaInfo?.nama_area || '')} - Meja ${this.escapeHtml(meja.nomor_meja)}</strong>
                        <span class="text-muted small">(Maks. ${meja.kapasitas} orang)</span>
                    </div>
                    <div class="fw-bold text-dark">${this.formatRupiah(meja.harga_reservasi)}</div>
                </div>
            `;
        }
        if (this.priceEl) {
            this.priceEl.textContent = this.formatRupiah(meja.harga_reservasi);
        }
    }

    clearSummary() {
        if (this.summaryEl) {
            this.summaryEl.innerHTML = '<span class="text-muted">Belum ada meja dipilih. Silakan klik meja berwarna <strong>hijau</strong> pada denah di atas.</span>';
        }
        if (this.priceEl) {
            this.priceEl.textContent = 'Rp 0';
        }
    }

    formatRupiah(num) {
        return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
    }

    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str ?? '';
        return div.innerHTML;
    }
}
