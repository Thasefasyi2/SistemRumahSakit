# Desain Visual - Situs Web Tim Medis Indonesia

## Filosofi Desain

### Warna Utama
- **Biru Medis (#2563EB)**: Warna utama yang menggambarkan kepercayaan, profesionalisme, dan ketenangan
- **Putih Bersih (#FFFFFF)**: Menyampaikan kebersihan, sterilitas, dan kesederhanaan medis
- **Abu Muda (#F8FAFC)**: Latar belakang yang lembut dan tidak mengganggu
- **Hijau Natural (#10B981)**: Aksen untuk tombol sukses dan status positif

### Tipografi
- **Font Utama**: Inter (sans-serif modern) - untuk teks biasa dan UI
- **Font Heading**: Playfair Display (serif elegan) - untuk judul dan hero section
- **Font Monospace**: JetBrains Mono - untuk nomor rekam medis dan data teknis

### Gaya Visual
- **Minimalis Medis**: Desain bersih dengan ruang putih yang cukup
- **Professional Warmth**: Menggabungkan keprofesionalan medis dengan kenyamanan pasien
- **Indonesian Touch**: Elemen budaya Indonesia yang halus dalam detail

## Efek Visual dan Animasi

### Efek yang Digunakan
1. **Anime.js**: Animasi halus untuk transisi halaman dan interaksi
2. **Typed.js**: Efek mengetik untuk hero section
3. **Splitting.js**: Animasi teks untuk judul yang menarik
4. **ECharts.js**: Visualisasi data pasien dan statistik rumah sakit
5. **Splide**: Carousel untuk testimoni dan gambar fasilitas
6. **p5.js**: Background interaktif berupa partikel medis
7. **PIXI.js**: Efek visual untuk hero background

### Animasi Spesifik
- **Hero Background**: Partikel abstrak bergerak lambat dengan warna biru muda
- **Judul Halaman**: Efek fade-in dengan stagger untuk setiap kata
- **Kartu Dokter**: Hover effect dengan shadow dan scale
- **Tabel Data**: Animasi row-by-row saat data dimuat
- **Tombol Aksi**: Micro-interaction dengan color morphing

### Header Effect
- **Gradient Flow**: Background dengan gradien biru yang bergerak perlahan
- **Floating Elements**: Ikon medis (stetoskop, cross) yang melayang halus
- **Parallax Subtle**: Efek kedalaman yang sangat ringan

## Layout dan Struktur

### Grid System
- **Desktop**: 12-column grid dengan margin 80px
- **Tablet**: 8-column grid dengan margin 40px  
- **Mobile**: Single column dengan margin 20px

### Komponen Utama
1. **Navigation Bar**: Fixed top dengan glassmorphism effect
2. **Hero Section**: Full height dengan background visual
3. **Content Sections**: Max-width 1200px, centered
4. **Footer**: Minimal dengan informasi kontak

### Spacing
- **Section Padding**: 80px vertikal di desktop, 40px di mobile
- **Element Margin**: 24px antara komponen
- **Card Padding**: 32px untuk konten dalam kartu

## Elemen Interaktif

### Hover States
- **Tombol**: Perubahan warna dengan transisi 0.3s
- **Kartu**: Elevated shadow dengan translateY(-4px)
- **Link**: Underline animation dari kiri ke kanan
- **Icon**: Scale 1.1 dengan color transition

### Form Elements
- **Input Fields**: Border berubah warna saat focus
- **Dropdown**: Smooth expand dengan opacity transition
- **Checkbox**: Custom design dengan checkmark animation

### Loading States
- **Skeleton**: Placeholder dengan shimmer effect
- **Progress**: Custom progress bar dengan gradient
- **Spinner**: Minimalist loading animation

## Responsiveness

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

### Mobile Optimizations
- **Navigation**: Hamburger menu dengan slide drawer
- **Tables**: Horizontal scroll dengan sticky columns
- **Forms**: Full-width inputs dengan larger touch targets
- **Images**: Optimized dengan lazy loading

## Aksesibilitas

### Warna
- **Kontras**: Minimal 4.5:1 untuk semua teks
- **Color Blind**: Warna yang aman untuk semua tipe
- **Dark Mode**: Opsi tema gelap untuk kenyamanan

### Navigasi
- **Keyboard**: Full keyboard navigation support
- **Screen Reader**: Semantic HTML dengan ARIA labels
- **Focus**: Clear focus indicators untuk semua elemen interaktif

## Brand Identity

### Logo Area
- **Placeholder**: Area untuk logo rumah sakit
- **Typography**: Nama rumah sakit dengan font yang kuat
- **Tagline**: "Melayani dengan Sepenuh Hati" dalam Bahasa Indonesia

### Ikonografi
- **Medical Icons**: Stetoskop, cross, heart rate
- **Indonesian Elements**: Motif batik yang sangat halus
- **Modern Minimalist**: Garis bersih dan bentuk geometris