import { bacaJadwal, simpanJadwal } from './storage.js';

// Fitur 1: Lihat Jadwal
export function lihatJadwal(selesaiCallback) {
  bacaJadwal((err, jadwal) => {
    if (err) {
      console.error('Gagal membaca file:', err.message);
      return selesaiCallback();
    }

    console.log('\n=== DAFTAR JADWAL IMAM SHOLAT ===');
    if (jadwal.length === 0) {
      console.log('Belum ada jadwal yang tersimpan.');
    } else {
      // console.table(jadwal);   // ini menampilkan dengan menggunakan table
      jadwal.forEach((item, index) => {
        console.log(`${index}. Hari: ${item.Hari} | Waktu: ${item.Waktu} | Imam: ${item.Imam}`);
      });
    }

    selesaiCallback();
  });
}

// Fitur 2: Tambah Jadwal (Nested Callbacks)
export function tambahJadwal(rl, selesaiCallback) {
  console.log('\n--- Tambah Jadwal Imam Baru ---');

  rl.question('Hari (contoh: Senin): ', (hari) => {
    rl.question('Waktu Sholat (Subuh/Dzuhur/Ashar/Maghrib/Isya): ', (waktu) => {
      rl.question('Nama Imam: ', (namaImam) => {
        // Setelah semua pertanyaan dijawab, baca file lama dulu
        bacaJadwal((err, jadwal) => {
          if (err) {
            console.error('Gagal membaca file:', err.message);
            return selesaiCallback();
          }

          jadwal.push({
            Hari: hari.trim(),
            Waktu: waktu.trim(),
            Imam: namaImam.trim(),
          });

          // Simpan data terbaru ke file
          simpanJadwal(jadwal, (simpanErr) => {
            if (simpanErr) {
              console.error('Gagal menyimpan jadwal:', simpanErr.message);
            } else {
              console.log('Jadwal berhasil disimpan ke file!');
            }
            selesaiCallback();
          });
        });
      });
    });
  });
}

// Fitur 3: Hapus Jadwal
export function hapusJadwal(rl, selesaiCallback) {
  bacaJadwal((err, jadwal) => {
    if (err) {
      console.error('Gagal membaca file:', err.message);
      return selesaiCallback();
    }

    if (jadwal.length === 0) {
      console.log('\nTidak ada jadwal untuk dihapus.');
      return selesaiCallback();
    }

    // console.table(jadwal); // ini untuk meampilkan pake table
        console.log('\n--- Daftar Jadwal ---');
    jadwal.forEach((item, index) => {
      console.log(`${index}. Hari: ${item.Hari} | Waktu: ${item.Waktu} | Imam: ${item.Imam}`);
    });


    rl.question('\nMasukkan nomor (index) yang ingin dihapus: ', (indexStr) => {
      const index = Number.parseInt(indexStr, 10);

      if (Number.isNaN(index) || index < 0 || index >= jadwal.length) {
        console.log('Nomor index tidak valid.');
        return selesaiCallback();
      }

      const terhapus = jadwal.splice(index, 1);

      simpanJadwal(jadwal, (simpanErr) => {
        if (simpanErr) {
          console.error('Gagal menyimpan perubahan:', simpanErr.message);
        } else {
          console.log(
            `🗑️ Jadwal imam "${terhapus[0].Imam}" (${terhapus[0].Hari} - ${terhapus[0].Waktu}) berhasil dihapus.`
          );
        }
        selesaiCallback();
      });
    });
  });
}