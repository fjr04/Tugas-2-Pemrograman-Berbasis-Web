var app = new Vue({
    el: '#app',
    data: {
        pengirimanList: [
            { kode: "REG", nama: "JNE Regular (3-5 hari)" },
            { kode: "EXP", nama: "JNE Express (1-2 hari)" },
            { kode: "SDS", nama: "SiCepat Halu (2-4 hari)" }
        ],
        paketList: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 },
            { kode: "PAKET-UT-003", nama: "PAKET Hukum", isi: ["HKUM4201", "HKUM4202"], harga: 135000 }
        ],
        // Data Dummy
        trackingData: {
            "DO2025-001": { 
                nim: "123456789", 
                nama: "Rina Wulandari", 
                status: "Dalam Pengiriman", 
                ekspedisi: "JNE Regular (3-5 hari)", 
                tanggalKirim: "2025-12-01", 
                paket: "PAKET-UT-001", 
                total: 120000 
            }
        },
        formDo: { 
            nim: "", 
            nama: "", 
            ekspedisi: "JNE Regular (3-5 hari)", 
            tanggalKirim: new Date().toISOString().slice(0, 10), 
            selectedPaketObj: null, 
            total: 0 
        }
    },
    watch: {
        'formDo.selectedPaketObj': function(newVal) {
            this.formDo.total = newVal ? newVal.harga : 0;
        },
        'formDo.nim': function(newVal) {
            if (/[^0-9]/.test(newVal)) {
                this.formDo.nim = newVal.replace(/[^0-9]/g, '');
            }
        }
    },
    computed: {
        generatedDoNumber: function() {
            const keys = Object.keys(this.trackingData);
            const currentYear = new Date().getFullYear();
            let sequence = 1;
            if (keys.length > 0) {
                 const lastKey = keys[keys.length - 1];
                 const parts = lastKey.split('-'); 
                 if(parts.length > 1) {
                     sequence = parseInt(parts[1]) + 1;
                 }
            }
            return `DO${currentYear}-${String(sequence).padStart(3, '0')}`;
        }
    },
    methods: {
        simpanDO: function() {
            if (!this.formDo.selectedPaketObj || !this.formDo.nama || !this.formDo.nim) {
                Swal.fire({ icon: 'warning', title: 'Data Belum Lengkap', text: 'Mohon lengkapi semua formulir!', confirmButtonColor: '#10b981' });
                return;
            }

            const newKey = this.generatedDoNumber;
            
            // STATUS DIUBAH: Menggunakan "Sedang Diproses" sesuai permintaan
            const newDO = {
                nim: this.formDo.nim,
                nama: this.formDo.nama,
                status: "Sedang Diproses", 
                ekspedisi: this.formDo.ekspedisi,
                tanggalKirim: this.formDo.tanggalKirim,
                paket: this.formDo.selectedPaketObj.kode,
                total: this.formDo.total
            };

            Vue.set(this.trackingData, newKey, newDO);
            
            Swal.fire({
                icon: 'success',
                title: 'DO Berhasil Dibuat!',
                text: 'Nomor Resi: ' + newKey + ' | Status: Sedang Diproses',
                confirmButtonColor: '#10b981',
                timer: 2500,
                showConfirmButton: false
            });

            this.formDo.nim = "";
            this.formDo.nama = "";
            this.formDo.selectedPaketObj = null;
        }
    }
});
