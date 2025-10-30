# Food Delivery Mobile App

Aplikasi mobile food delivery yang dibangun dengan React Native, menampilkan antarmuka modern untuk memesan makanan dengan mudah.

## Fitur Utama

- **Home Screen**: Tampilan utama dengan banner promosi delivery gratis dan kategori makanan
- **Food Categories**: Navigasi kategori makanan (Pizza, Burger, Chicken, Dessert)
- **Food Cards**: Kartu produk dengan gambar, nama, harga, dan tombol favorit
- **Product Detail**: Halaman detail produk dengan informasi lengkap, ingredients, dan opsi add to cart
- **Modern UI**: Desain antarmuka yang modern dengan gradient, shadow, dan animasi

## Teknologi yang Digunakan

- **React Native 0.72.6**
- **React Navigation** - untuk navigasi antar screen
- **React Native Vector Icons** - untuk ikon-ikon
- **React Native Linear Gradient** - untuk efek gradient
- **React Native Gesture Handler** - untuk gesture handling
- **React Native Safe Area Context** - untuk safe area handling

## Struktur Project

```
src/
├── screens/
│   ├── HomeScreen.js          # Screen utama dengan daftar makanan
│   └── ProductDetailScreen.js # Screen detail produk
├── components/
│   ├── FoodCard.js           # Komponen kartu makanan
│   └── CategoryTab.js        # Komponen tab kategori
├── navigation/               # Konfigurasi navigasi
├── utils/                    # Utility functions
└── App.js                   # Root component dengan navigation setup
```

## Instalasi dan Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install iOS Dependencies (jika menggunakan iOS)**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Jalankan Metro Bundler**
   ```bash
   npm start
   ```

4. **Jalankan di Android**
   ```bash
   npm run android
   ```

5. **Jalankan di iOS**
   ```bash
   npm run ios
   ```

## Screenshots

Aplikasi ini menampilkan:
- Home screen dengan banner delivery service
- Grid layout untuk food items
- Kategori makanan dengan ikon
- Detail produk dengan ingredients
- Tombol add to cart dengan quantity selector

## Kustomisasi

### Menambah Kategori Baru
Edit array `categories` di `HomeScreen.js` dan tambahkan ikon yang sesuai di `CategoryTab.js`.

### Menambah Food Items
Edit array `foodItems` di `HomeScreen.js` dengan struktur:
```javascript
{
  id: number,
  name: string,
  price: number,
  image: string,
  rating: number,
  category: string,
}
```

### Mengubah Warna Tema
Warna utama aplikasi (`#FF6B6B`) dapat diubah di semua file style untuk konsistensi tema.

## Development

Untuk development, pastikan:
- React Native development environment sudah ter-setup
- Android Studio untuk Android development
- Xcode untuk iOS development (macOS only)
- Node.js versi 16 atau lebih tinggi

## Build untuk Production

```bash
# Android
cd android && ./gradlew assembleRelease

# iOS
cd ios && xcodebuild -workspace YourApp.xcworkspace -scheme YourApp -configuration Release
```

## Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request