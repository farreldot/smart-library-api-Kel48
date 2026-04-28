// --- BAGIAN 1: Import Library Utama ---
// Ketik ini di baris paling pertama
import express from 'express';
import dotenv from 'dotenv';
import bookRoutes from './routes/bookRoutes.js';
import loanRoutes from './routes/loanRoutes.js';
import memberRoutes from './routes/memberRoutes.js'; 
import authorRoutes from './routes/authorRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

// --- BAGIAN 3: Konfigurasi Aplikasi ---
// Kode ini diletakkan setelah semua import selesai
dotenv.config();

const app = express();
app.use(express.json()); // Supaya server bisa membaca data format JSON

// --- BAGIAN 4: Pendaftaran Rute ---
// Menghubungkan URL dengan file rute yang di-import tadi
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/categories', categoryRoutes);

// Route dasar untuk cek server
app.get('/', (req, res) => res.send('Smart Library API is Running...'));

// --- BAGIAN 5: Menjalankan Server ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` 🚀 Server running on http://localhost:${PORT}`);
});