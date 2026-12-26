/**
 * Komponen Denah Tempat Duduk (Seat Layout) Interaktif - WARUNG 88
 * Mendukung pemilihan 1 meja maupun gabung beberapa meja di Area Aula, Area Lesehan, dan Area VIP.
 */
class Warung88SeatLayout {
    constructor(options) {
        this.apiUrl = options.apiUrl;
        this.container = document.getElementById(options.containerId);
        this.landmarkEl = document.getElementById(options.landmarkId);
        this.noteEl = options.noteId ? document.getElementById(options.noteId) : null;
        this.selectedInput = document.getElementById(options.selectedInputId);
        this.summaryEl = document.getElementById(options.summaryId);
        this.priceEl = document.getElementById(options.priceId);
        this.guestInput = document.getElementById(options.guestInputId);
        this.onSelect = options.onSelect || null;
        this.mejaList = [];
        this.canCombine = false;
        this.selectedMejaIds = this.parseIds(options.initialMejaIds ?? options.initialMejaId);
    }

    parseIds(raw) {
        if (!raw) return [];
        const parts = Array.isArray(raw) ? raw : String(raw).split(',');
        const seen = new Set();
        const result = [];
        parts.forEach(p => {
            const clean = String(p).trim();
            if (clean && clean !== '0' && !seen.has(clean)) {
                seen.add(clean);
                result.push(clean);
            }
        });
        return result;
    }

    get selectedMejaId() {
        return this.selectedMejaIds.join(',');
    }

    set selectedMejaId(val) {
        this.selectedMejaIds = this.parseIds(val);
    }

    clearSelection() {
        this.selectedMejaIds = [];
        if (this.selectedInput) this.selectedInput.value = '';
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
            this.canCombine = typeof data.can_combine === 'boolean'
                ? data.can_combine
                : (window.W88 && typeof window.W88.canCombineTables === 'function'
                    ? window.W88.canCombineTables(data.area?.nama_area)
                    : false);

            if (this.landmarkEl) {
                this.landmarkEl.textContent = data.landmark || 'Area Makan Warung 88';
            }
            this.updateCombineNote(data.area);
            this.render(data.area);
        } catch (err) {
            this.container.innerHTML = '<div class="alert alert-danger mb-0">Terjadi kesalahan saat memuat denah meja.</div>';
        }
    }

    updateCombineNote(areaInfo) {
        if (!this.noteEl) return;
        const namaArea = this.escapeHtml(areaInfo?.nama_area || 'Area ini');
        if (this.canCombine) {
            this.noteEl.className = 'alert alert-warning small py-2 px-3 mb-3';
            this.noteEl.innerHTML = `<i class="bi bi-diagram-3-fill me-1"></i><strong>Fitur Gabung Meja Aktif (${namaArea}):</strong> Klik beberapa meja berwarna <strong>hijau</strong> untuk menggabungkan kapasitas kursi sesuai kebutuhan rombongan Anda. Klik ulang meja berwarna orange untuk membatalkan pilihan.`;
        } else {
            this.noteEl.className = 'alert alert-light border small py-2 px-3 mb-3 text-muted';
            this.noteEl.innerHTML = `<i class="bi bi-info-circle me-1"></i><strong>${namaArea}:</strong> Pilih 1 meja berwarna <strong>hijau</strong> per reservasi. (Gabung meja tersedia di Area Aula, Area Lesehan, dan Area VIP.)`;
        }
    }

    render(areaInfo) {
        if (!this.mejaList.length) {
            this.container.innerHTML = '<div class="text-muted text-center py-4">Belum ada meja pada area ini.</div>';
            this.clearSummary();
            return;
        }

        // Pertahankan hanya meja terpilih yang masih tersedia
        let validIds = this.selectedMejaIds.filter(id =>
            this.mejaList.some(m => String(m.id_meja) === id && m.status_visual === 'tersedia')
        );
        if (!this.canCombine && validIds.length > 1) {
            validIds = [validIds[0]];
        }
        this.selectedMejaIds = validIds;
        if (this.selectedInput) {
            this.selectedInput.value = validIds.join(',');
        }

        const selectedMejas = this.mejaList.filter(m => validIds.includes(String(m.id_meja)));
        const totalKap = selectedMejas.reduce((sum, m) => sum + (Number(m.kapasitas) || 0), 0);
        if (this.guestInput) {
            if (selectedMejas.length > 0) {
                this.guestInput.max = totalKap;
                if (Number(this.guestInput.value) > totalKap) {
                    this.guestInput.value = totalKap;
                }
            } else {
                this.guestInput.max = 44;
            }
        }

        const grid = document.createElement('div');
        grid.className = 'seat-grid';

        this.mejaList.forEach(meja => {
            const isSelected = validIds.includes(String(meja.id_meja));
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

        if (selectedMejas.length > 0) {
            this.updateSummary(selectedMejas, areaInfo);
        } else {
            this.clearSummary();
        }
    }

    selectMeja(meja, areaInfo) {
        const idStr = String(meja.id_meja);
        if (this.canCombine) {
            if (this.selectedMejaIds.includes(idStr)) {
                this.selectedMejaIds = this.selectedMejaIds.filter(id => id !== idStr);
            } else {
                this.selectedMejaIds = [...this.selectedMejaIds, idStr];
            }
        } else {
            this.selectedMejaIds = [idStr];
        }

        this.render(areaInfo);

        const selectedMejas = this.mejaList.filter(m => this.selectedMejaIds.includes(String(m.id_meja)));
        if (typeof this.onSelect === 'function') {
            this.onSelect(selectedMejas, areaInfo);
        }
    }

    updateSummary(selectedMejas, areaInfo) {
        const list = Array.isArray(selectedMejas) ? selectedMejas : [selectedMejas];
        const totalKap = list.reduce((sum, m) => sum + (Number(m.kapasitas) || 0), 0);
        const nomorList = list.map(m => this.escapeHtml(m.nomor_meja)).join(', ');
        const harga = window.W88 && typeof window.W88.getHargaReservasiArea === 'function'
            ? window.W88.getHargaReservasiArea(areaInfo?.nama_area || '', totalKap)
            : (list[0]?.harga_reservasi || 100000);
        const badgeText = list.length > 1 ? `Gabung ${list.length} Meja` : 'Dipilih';

        if (this.summaryEl) {
            this.summaryEl.innerHTML = `
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <div>
                        <span class="badge bg-warning text-dark me-1">${badgeText}</span>
                        <strong>${this.escapeHtml(areaInfo?.nama_area || '')} - Meja ${nomorList}</strong>
                        <span class="text-muted small">(Total maks. ${totalKap} orang)</span>
                    </div>
                    <div class="fw-bold text-dark">${this.formatRupiah(harga)}</div>
                </div>
            `;
        }
        if (this.priceEl) {
            this.priceEl.textContent = this.formatRupiah(harga);
        }
    }

    clearSummary() {
        if (this.summaryEl) {
            const hint = this.canCombine
                ? 'Belum ada meja dipilih. Klik satu atau beberapa meja berwarna <strong>hijau</strong> pada denah di atas untuk memilih atau menggabungkan meja.'
                : 'Belum ada meja dipilih. Silakan klik meja berwarna <strong>hijau</strong> pada denah di atas.';
            this.summaryEl.innerHTML = `<span class="text-muted">${hint}</span>`;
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
