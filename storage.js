import * as fs from 'node:fs';

const FILE_PATH = './jadwal-imam.json';

// Membaca jadwal menggunakan callback(err, data)
export function bacaJadwal(callback) {
  fs.readFile(FILE_PATH, 'utf8', (err, data) => {
    if (err) {
      // Jika file belum ada, kembalikan error null dan array kosong []
      if (err.code === 'ENOENT') {
        return callback(null, []);
      }
      return callback(err, null);
    }

    try {
      const parsedData = JSON.parse(data);
      callback(null, parsedData);
    } catch (parseErr) {
      callback(parseErr, null);
    }
  });
}

// Menyimpan jadwal menggunakan callback(err)
export function simpanJadwal(data, callback) {
  const jsonString = JSON.stringify(data, null, 2);
  fs.writeFile(FILE_PATH, jsonString, 'utf8', (err) => {
    if (err) return callback(err);
    callback(null);
  });
}
