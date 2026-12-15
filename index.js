import * as readline from 'node:readline';
import { stdin as input, stdout as output } from 'node:process';
import { lihatJadwal, tambahJadwal, hapusJadwal } from './menu.js';

const rl = readline.createInterface({ input, output });

function tampilkanMenu() {
  console.log('\n=============================');
  console.log(' APLIKASI JADWAL IMAM SHOLAT');
  console.log('=============================');
  console.log('1. Lihat Jadwal Imam');
  console.log('2. Tambah Jadwal Imam');
  console.log('3. Hapus Jadwal Imam');
  console.log('4. Keluar');

  rl.question('\nPilih menu (1-4): ', (pilihan) => {
    switch (pilihan.trim()) {
      case '1':
        // Kirim tampilkanMenu sebagai callback agar menu muncul lagi setelah selesai
        lihatJadwal(tampilkanMenu);
        break;
      case '2':
        tambahJadwal(rl, tampilkanMenu);
        break;
      case '3':
        hapusJadwal(rl, tampilkanMenu);
        break;
      case '4':
        console.log('Terima kasih, program selesai.');
        rl.close();
        break;
      default:
        console.log('⚠️ Pilihan tidak valid. Silakan pilih angka 1 sampai 4.');
        tampilkanMenu();
    }
  });
}

// Jalankan aplikasi pertama kali
tampilkanMenu();
