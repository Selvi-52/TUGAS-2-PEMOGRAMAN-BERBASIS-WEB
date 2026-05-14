 const { createApp } = Vue;

createApp({
  data() {
    return {
      stokBahanAjar: [...dummyBahanAjar],
      upbjjList: dummyUpbjjList,
      kategoriList: dummyKategoriList,
      filterUpbjj: '',
      filterKategori: '',
      filterReorder: false,
      sortBy: 'judul',
      errorMessage: '',
      isEdit: false,
      editIndex: null,
      form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' }
    }
  },
 
  computed: {
    dataTerfilter() {
      let hasil = this.stokBahanAjar;

      if (this.filterUpbjj) {
        hasil = hasil.filter(item => item.upbjj === this.filterUpbjj);
      }
   
      if (this.filterUpbjj && this.filterKategori) {
        hasil = hasil.filter(item => item.kategori === this.filterKategori);
      }
      if (this.filterReorder) {
        hasil = hasil.filter(item => item.qty < item.safety || item.qty === 0);
      }

      // Fitur Sorting
      return hasil.sort((a, b) => {
        if (this.sortBy === 'qty') return a.qty - b.qty;
        return a.judul.localeCompare(b.judul);
      });
    }
  },
 
  watch: {

    filterUpbjj(baru, lama) {
      if (baru !== lama) this.filterKategori = '';
    },
    // Watcher 2: Memberikan alert log sederhana ketika ada barang masuk kondisi krisis
    stokBahanAjar: {
      handler(baru) {
        const butuhPerhatian = baru.filter(i => i.qty < i.safety).length;
        console.log(`Log Pengawas: Ada ${butuhPerhatian} bahan ajar membutuhkan re-order.`);
      },
      deep: true
    }
  },
  methods: {
    resetFilter() {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterReorder = false;
      this.sortBy = 'judul';
    },
    // Indikator 4 & 1.6: Validasi Formulir & Manipulasi Data
    simpanBahanAjar() {
      if (!this.form.kode || !this.form.judul || !this.form.kategori || !this.form.upbjj) {
        this.errorMessage = "Semua field utama wajib diisi!";
        return;
      }
      this.errorMessage = "";

      if (this.isEdit) {
        const idx = this.stokBahanAjar.findIndex(i => i.kode === this.form.kode);
        if (idx !== -1) this.stokBahanAjar[idx] = { ...this.form };
        this.batalEdit();
      } else {
        // Cek duplikasi kode
        if (this.stokBahanAjar.some(i => i.kode === this.form.kode)) {
          this.errorMessage = "Kode MK sudah terdaftar!";
          return;
        }
        this.stokBahanAjar.push({ ...this.form });
        this.resetForm();
      }
    },
    pilihEdit(item) {
      this.isEdit = true;
      this.form = { ...item };
    },
    batalEdit() {
      this.isEdit = false;
      this.resetForm();
    },
    resetForm() {
      this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: 0, safety: 0, catatanHTML: '' };
    }
  }
}).mount('#app');
