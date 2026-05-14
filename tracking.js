const { createApp } = Vue;

createApp({
  data() {
    return {
      listDO: [],
      paketList: dummyPaket,
      selectedPaketKode: "",
      sequenceNumber: 1,
      errorMessage: "",
      form: {
        noDO: "",
        nim: "",
        nama: "",
        ekspedisi: "JNE Regular",
        tanggalKirim: "",
        totalHarga: 0,
      },
    };
  },
  mounted() {
    this.generateNoDO();
    this.setLocalTime();
  },
  computed: {
   
    detailPaket() {
      return (
        this.paketList.find((p) => p.kode === this.selectedPaketKode) || null
      );
    },
  },
  watch: {
   
    detailPaket(baru) {
      if (baru) {
        this.form.totalHarga = baru.harga;
      } else {
        this.form.totalHarga = 0;
      }
    },
    
    sequenceNumber() {
      this.generateNoDO();
    },
  },
  methods: {
    generateNoDO() {
      const tahun = new Date().getFullYear();
      const padSeq = String(this.sequenceNumber).padStart(3, "0");
      this.form.noDO = `DO${tahun}-${padSeq}`;
    },
    setLocalTime() {
      const sekarang = new Date();
      this.form.tanggalKirim = sekarang.toLocaleString("id-ID");
    },
    tambahDO() {
 
      if (!this.form.nim || !this.form.nama || !this.selectedPaketKode) {
        this.errorMessage =
          "NIM, Nama Mahasiswa, dan Pilihan Paket wajib diisi!";
        return;
      }
      this.errorMessage = "";

      this.listDO.push({ ...this.form });

      this.sequenceNumber++;

      this.form.nim = "";
      this.form.nama = "";
      this.selectedPaketKode = "";
      this.setLocalTime();
    },
  },
}).mount("#app");
