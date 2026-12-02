// Cara mengganti gambar dengan foto produk sendiri:
// 1. Simpan gambar Anda ke folder: public/images/products/
//    (contoh: public/images/products/butter-croissant.jpg)
// 2. Ganti nilai `image` di bawah menjadi:
//    image: '/images/products/butter-croissant.jpg'

export const products = [
  {
    id: 1,
    name: 'Doughnuts Reguler',
    category: 'Doughnuts',
    description: 'Donat lembut dengan pilihan topping menarik dan cita rasa manis yang memanjakan setiap gigitan.',
    price: 35000,
    tag: 'Terlaris',
    image: '/images/products/DonutsMadona1.jpeg',
  },
  {
    id: 2,
    name: 'Doughnuts Mini',
    category: 'Doughnuts',
    description: 'Donat berukuran mini dengan tampilan menggemaskan, cocok untuk berbagi kebahagiaan di setiap momen.',
    price: 37000,
    tag: 'Favorit',
    image: '/images/products/DonutsMadona2.jpeg',
  },
  {
    id: 3,
    name: 'Hampers Idul Fitri',
    category: 'Hampers',
    description: 'Pilihan bingkisan spesial dengan sajian premium Madona untuk melengkapi hangatnya momen kebersamaan Idul Fitri.',
    price: 45000,
    tag: 'Pilihan Baker',
    image: '/images/products/HampersRamadhan3.jpeg',
  },
  {
    id: 4,
    name: 'Chiffon Cheese Cake',
    category: 'Cakes',
    description: 'Chiffon cake bertekstur ringan dan lembut dengan sentuhan keju yang memberikan cita rasa istimewa.',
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
