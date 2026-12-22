const ALAMAT_API = 'https://dummyjson.com';

// Mengambil daftar produk
export async function ambilDaftarProduk() {
  const respons = await fetch(`${ALAMAT_API}/products?sortBy=rating&order=desc`);

  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }

  const data = await respons.json();
  return data.products;
}

// Mengambil detail produk berdasarkan ID
export async function ambilDetailProduk(id) {
  const respons = await fetch(`${ALAMAT_API}/products/${id}`);

  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }

  return await respons.json();
}
