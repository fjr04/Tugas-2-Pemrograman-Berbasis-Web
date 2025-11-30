var app = new Vue({
    el: '#app',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        stok: [
            { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024</em>" },
            { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
            { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u>" },
            { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>" },
            { kode: "ADPU4410", judul: "Kebijakan Publik", kategori: "MK Wajib", upbjj: "Padang", lokasiRak: "R4-D1", harga: 75000, qty: 0, safety: 5, catatanHTML: "<span style='color:red'>JANGAN ORDER</span>" }
        ],
        filter: { upbjj: "", kategori: "", reorderOnly: false },
        sortBy: "judul",
        isEditMode: false,
        editingIndex: null,
        formData: { kode: "", judul: "", kategori: "", upbjj: "", lokasiRak: "", harga: 0, qty: 0, safety: 0, catatanHTML: "" }
    },
    watch: {
        'filter.upbjj': function(newVal) {
            this.filter.kategori = ""; 
        }
    },
    computed: {
        filteredStok: function() {
            let result = this.stok;
            if (this.filter.upbjj) result = result.filter(item => item.upbjj === this.filter.upbjj);
            if (this.filter.kategori) result = result.filter(item => item.kategori === this.filter.kategori);
            if (this.filter.reorderOnly) result = result.filter(item => item.qty < item.safety || item.qty === 0);
            
            return result.sort((a, b) => {
                if (this.sortBy === 'judul') return a.judul.localeCompare(b.judul);
                if (this.sortBy === 'qty') return b.qty - a.qty;
                if (this.sortBy === 'harga') return a.harga - b.harga;
                return 0;
            });
        }
    },
    methods: {
        // --- FITUR BARU: RESET FILTER ---
        resetFilter: function() {
            this.filter.upbjj = "";
            this.filter.kategori = "";
            this.filter.reorderOnly = false;
            this.sortBy = "judul";
            
            // Notifikasi Kecil (Toast)
            Swal.fire({
                icon: 'info',
                title: 'Filter Direset',
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 1500
            });
        },
        
        simpanData: function() {
            if(!this.formData.kode || !this.formData.judul || !this.formData.upbjj) {
                Swal.fire({ icon: 'warning', title: 'Data Belum Lengkap', text: 'Mohon lengkapi formulir!', confirmButtonColor: '#2563eb' });
                return;
            }
            
            if (this.isEditMode) {
                Object.assign(this.stok[this.editingIndex], this.formData);
                Swal.fire({ icon: 'success', title: 'Berhasil Update!', text: 'Data bahan ajar berhasil diperbarui.', timer: 1500, showConfirmButton: false });
                this.batalEdit();
            } else {
                this.stok.push({...this.formData});
                Swal.fire({ icon: 'success', title: 'Berhasil Disimpan!', text: 'Bahan ajar baru telah ditambahkan.', timer: 1500, showConfirmButton: false });
                this.resetForm();
            }
        },
        editData: function(item) {
            this.isEditMode = true;
            this.editingIndex = this.stok.indexOf(item);
            this.formData = {...item};
            const collapseElement = document.getElementById('collapseForm');
            if(collapseElement) {
                const bsCollapse = new bootstrap.Collapse(collapseElement, { toggle: false });
                bsCollapse.show();
            }
            window.scrollTo(0,0);
        },
        batalEdit: function() {
            this.isEditMode = false;
            this.editingIndex = null;
            this.resetForm();
            const collapseElement = document.getElementById('collapseForm');
            if(collapseElement) {
                const bsCollapse = new bootstrap.Collapse(collapseElement, { toggle: false });
                bsCollapse.hide();
            }
        },
        resetForm: function() {
            this.formData = { kode: "", judul: "", kategori: "", upbjj: "", lokasiRak: "", harga: 0, qty: 0, safety: 0, catatanHTML: "" };
        }
    }
});
