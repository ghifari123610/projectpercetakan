
require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

console.log('Mencoba menghubungkan ke MongoDB...');
console.log('URI:', MONGODB_URI);

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI tidak ditemukan. Pastikan file .env Anda sudah benar.');
  process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Berhasil terhubung ke MongoDB!');
    mongoose.connection.close();
    process.exit(0);
  })
  .catch(err => {
    console.error('Gagal terhubung ke MongoDB:');
    console.error(err);
    process.exit(1);
  });
