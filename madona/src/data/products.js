// Cara mengganti gambar dengan foto produk sendiri:
// 1. Simpan gambar Anda ke folder: public/images/products/
//    (contoh: public/images/products/butter-croissant.jpg)
// 2. Ganti nilai `image` di bawah menjadi:
//    image: '/images/products/butter-croissant.jpg'

export const products = [
  {
    id: 1,
    name: 'Doughnuts Reguler',
    category: 'Pastri',
    description: 'Pastri berlapis renyah dengan aroma mentega yang lembut.',
    price: 35000,
    tag: 'Terlaris',
    image: '/images/products/DonutsMadona1.jpeg',
  },
  {
    id: 2,
    name: 'Doughnuts Mini',
    category: 'Pastri',
    description: 'Gulungan kayu manis hangat dengan glaze manis.',
    price: 37000,
    tag: 'Favorit',
    image: '/images/products/DonutsMadona2.jpeg',
  },
  {
    id: 3,
    name: 'Hampers Idul fitri',
    category: 'Roti',
    description: 'Roti lembut dengan isian cokelat yang menggoda.',
    price: 45000,
    tag: 'Pilihan Baker',
    image: '/images/products/HampersRamadhan3.jpeg',
  },
  {
    id: 4,
    name: 'Chiffon Cheese Cake',
    category: 'Pastri',
    description: 'Pastri renyah dengan stroberi dan krim lembut.',
    price: 35000,
    tag: 'Fresh',
    image: '/images/products/ChiffonCheseCake4.jpeg',
  },
  {
    id: 5,
    name: 'Soft Milk Bread',
    category: 'Roti',
    description: 'Roti susu lembut dengan tekstur ringan dan fluffy.',
    price: 48000,
    tag: 'Terlaris',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 6,
    name: 'Chocolate Cookies',
    category: 'Kukis',
    description: 'Kukis renyah dengan potongan cokelat premium.',
    price: 25000,
    tag: 'Favorit',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85',
  },
]
