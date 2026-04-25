function updateDashboardStats() {
    const data = JSON.parse(localStorage.getItem('riwayat_penjualan')) || [];
    // Ganti angka di card penjualan
    const elemenPenjualan = document.getElementById('stat-penjualan'); 
    if(elemenPenjualan) elemenPenjualan.innerText = data.length;
}
window.onload = updateDashboardStats;
// Ganti fungsi beli Anda dengan ini
function buyItem(id) {
    const p = products.find(item => item.id === id);
    const qty = document.getElementById(`qty-${id}`).value;
    const total = qty * p.harga;

    // 1. Siapkan data transaksi
    const transaksiBaru = {
        inv: 'INV-' + Math.floor(Math.random() * 90000 + 10000), // Nomor invoice acak
        waktu: new Date().toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        produk: p.nama,
        jumlah: qty,
        total: total
    };

    // 2. Ambil data lama dari localStorage, tambah yang baru, lalu simpan kembali
    let databaseRiwayat = JSON.parse(localStorage.getItem('riwayat_penjualan')) || [];
    databaseRiwayat.unshift(transaksiBaru); // Data terbaru muncul paling atas
    localStorage.setItem('riwayat_penjualan', JSON.stringify(databaseRiwayat));

    // 3. Tampilkan pesan sukses
    document.getElementById('modal-text').innerHTML = `Berhasil membeli <b>${qty}x ${p.nama}</b>.<br>Silakan cek menu Riwayat Penjualan!`;
    buyModal.show();
}
// Fungsi ini harus dipanggil saat window.onload
function loadRiwayatData() {
    const listTable = document.getElementById('riwayat-list');
    
    // 1. Ambil data dari "kunci" yang sama: riwayat_penjualan
    const dataPenjualan = JSON.parse(localStorage.getItem('riwayat_penjualan')) || [];

    // 2. Jika kosong, beri tahu user
    if (dataPenjualan.length === 0) {
        listTable.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-muted">Belum ada transaksi.</td></tr>`;
        return;
    }

    // 3. Jika ada, tampilkan ke tabel
    listTable.innerHTML = dataPenjualan.map(item => `
        <tr>
            <td><span class="badge bg-dark">#${item.inv}</span></td>
            <td>${item.waktu}</td>
            <td><b>${item.produk}</b></td>
            <td class="text-center">${item.jumlah}</td>
            <td class="text-end fw-bold text-success">Rp ${item.total.toLocaleString()}</td>
        </tr>
    `).join('');
}

// Jalankan otomatis
window.onload = loadRiwayatData;