const KeranjangBelanja = (function () {
  let instance;

  function init() {
    // PRIVATE
    const items = [];
    const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

    function tambah(nama, harga, jumlah = 1) {
      const item = items.find((i) => i.nama === nama);
      if (item) {
        item.jumlah += jumlah;
      } else {
        items.push({ nama, harga, jumlah });
      }
    }

    function hapus(nama) {
      const idx = items.findIndex((i) => i.nama === nama);
      if (idx === -1) return false;
      items.splice(idx, 1);
      return true;
    }

    function total() {
      return items.reduce((sum, i) => sum + i.harga * i.jumlah, 0);
    }

    function tampilkan() {
      items.forEach((i) => {
        console.log(`- ${i.nama} x${i.jumlah} = ${rupiah(i.harga * i.jumlah)}`);
      });
      console.log(`Total: ${rupiah(total())}`);
    }

    // PUBLIC: satu tempat untuk melihat apa yang diungkap
    return { tambah, hapus, total, tampilkan };
  }

  return {
    getInstance() {
      if (!instance) instance = init();
      return instance;
    },
  };
})();

// ===== Kode pengujian (jangan diubah) =====
const k1 = KeranjangBelanja.getInstance();
k1.tambah("Buku", 50000, 2);
k1.tambah("Pulpen", 5000, 3);

const k2 = KeranjangBelanja.getInstance();
k2.tambah("Buku", 50000, 1);

console.log("Keranjang sama?", k1 === k2);
k2.tampilkan();
console.log("Hapus Pulpen:", k1.hapus("Pulpen"));
console.log("Hapus Pensil:", k1.hapus("Pensil"));
k1.tampilkan();