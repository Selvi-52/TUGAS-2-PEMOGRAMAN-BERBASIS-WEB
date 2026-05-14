const dummyBahanAjar = [
  {
    kode: "MKWI4101",
    judul: "Pendidikan Agama Islam",
    kategori: "MKDU",
    upbjj: "Jakarta",
    lokasiRak: "A-01",
    qty: 50,
    safety: 20,
    catatanHTML: "<b>Edisi 2</b> - Stok Baru",
  },
  {
    kode: "MKWI4102",
    judul: "Pendidikan Kewarganegaraan",
    kategori: "MKDU",
    upbjj: "Bogor",
    lokasiRak: "A-02",
    qty: 15,
    safety: 25,
    catatanHTML: "<i>Revisi Cetakan terbaru</i>",
  },
  {
    kode: "EKMA4111",
    judul: "Pengantar Bisnis",
    kategori: "FE",
    upbjj: "Jakarta",
    lokasiRak: "B-01",
    qty: 0,
    safety: 10,
    catatanHTML:
      "<strong style='color:red;'>KOSONG</strong> - Menunggu Kiriman Pusat",
  },
  {
    kode: "HKUM4101",
    judul: "Pengantar Ilmu Hukum",
    kategori: "FHISIP",
    upbjj: "Bandung",
    lokasiRak: "C-05",
    qty: 40,
    safety: 15,
    catatanHTML: "Aman",
  },
];

const dummyUpbjjList = [
  "Jakarta",
  "Bogor",
  "Bandung",
  "Surabaya",
  "Pekanbaru",
  "Medan",
  "Bali",
  "Papua",
  "Makassar",
];
const dummyKategoriList = ["MKDU", "FE", "FHISIP", "FKIP", "FST"];

const dummyPaket = [
  {
    kode: "PKT-01",
    nama: "Paket Semester 1 Manajemen",
    harga: 450000,
    isi: ["EKMA4111", "MKWI4101"],
  },
  {
    kode: "PKT-02",
    nama: "Paket Semester 1 Hukum",
    harga: 2500000,
    isi: ["HKUM4101", "MKWI4102"],
  },
  {
    kode: "PKT-03",
    nama: "Paket Dasar Umum UT",
    harga: 300000,
    isi: ["MKWI4101", "MKWI4102"],
  },
];
