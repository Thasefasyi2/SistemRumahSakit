# Kerangka Proyek - Situs Web Tim Medis Indonesia

## Struktur File

```
/mnt/okcomputer/output/
├── index.html              # Landing Page
├── patient-data.html       # Manajemen Data Pasien
├── about.html             # Profil Rumah Sakit
├── facilities.html        # Fasilitas & Layanan
├── doctors.html           # Profil Dokter
├── contact.html           # Kontak & Informasi
├── main.js               # JavaScript Utama
├── resources/            # Folder Aset
│   ├── hero-medical.jpg  # Hero background
│   ├── doctor-1.jpg      # Foto dokter 1
│   ├── doctor-2.jpg      # Foto dokter 2
│   ├── doctor-3.jpg      # Foto dokter 3
│   ├── doctor-4.jpg      # Foto dokter 4
│   ├── doctor-5.jpg      # Foto dokter 5
│   ├── doctor-6.jpg      # Foto dokter 6
│   ├── facility-1.jpg    # Foto fasilitas 1
│   ├── facility-2.jpg    # Foto fasilitas 2
│   ├── facility-3.jpg    # Foto fasilitas 3
│   └── facility-4.jpg    # Foto fasilitas 4
├── interaction.md        # Dokumen Interaksi
├── design.md            # Dokumen Desain
└── outline.md           # Dokumen ini
```

## Deskripsi Halaman

### 1. index.html - Landing Page
**Tujuan**: Halaman utama yang memberikan kesan pertama profesional
**Konten**:
- Navigation bar dengan logo dan menu utama
- Hero section dengan background visual medis
- Informasi singkat tentang rumah sakit
- Highlight layanan unggulan
- Call-to-action untuk berbagai seksi
- Footer dengan informasi kontak

**Fitur Khusus**:
- Animasi hero background dengan partikel
- Typed.js untuk tagline dinamis
- Smooth scroll navigation
- Responsive hero image

### 2. patient-data.html - Manajemen Data Pasien
**Tujuan**: Sistem CRUD untuk mengelola data pasien
**Konten**:
- Form input data pasien lengkap
- Tabel data pasien dengan fitur sorting
- Tombol aksi (Edit, Hapus, Lihat Detail)
- Fitur pencarian dan filter
- Statistik pasien sederhana
- Export/import data functionality

**Fitur Khusus**:
- Local storage untuk persistensi data
- Validasi form real-time
- Modal untuk detail pasien
- Animasi loading states
- Responsive table design

### 3. about.html - Profil Rumah Sakit
**Tujuan**: Menyajikan informasi lengkap tentang rumah sakit
**Konten**:
- Sejarah dan visi misi rumah sakit
- Nilai-nilai dan komitmen
- Prestasi dan akreditasi
- Tim manajemen
- Foto-foto rumah sakit

**Fitur Khusus**:
- Timeline untuk sejarah
- Gallery image dengan lightbox
- Statistics counter animation
- Parallax scrolling effects

### 4. facilities.html - Fasilitas & Layanan
**Tujuan**: Menampilkan fasilitas dan layanan yang tersedia
**Konten**:
- Daftar fasilitas medis lengkap
- Deskripsi setiap layanan
- Foto fasilitas
- Informasi jam operasional
- Prosedur pelayanan

**Fitur Khusus**:
- Filter kategori fasilitas
- Image carousel untuk setiap fasilitas
- Interactive service cards
- Booking/appointment integration

### 5. doctors.html - Profil Dokter
**Tujuan**: Menampilkan profil tim medis
**Konten**:
- Grid kartu dokter
- Foto, nama, dan spesialisasi
- Pengalaman dan pendidikan
- Jadwal praktik
- Kontak informasi

**Fitur Khusus**:
- Filter berdasarkan spesialisasi
- Search functionality
- Doctor detail modal
- Appointment booking system

### 6. contact.html - Kontak & Informasi
**Tujuan**: Menyediakan informasi kontak dan layanan pelanggan
**Konten**:
- Informasi kontak lengkap
- Lokasi dengan peta
- Form feedback/pesan
- Jam operasional
- Emergency contact

**Fitur Khusus**:
- Interactive map (Leaflet)
- Contact form validation
- Social media integration
- Live chat widget

## Fungsionalitas JavaScript (main.js)

### 1. Patient Management System
```javascript
// CRUD Operations
- createPatient()
- readPatients()
- updatePatient()
- deletePatient()
- searchPatients()
- filterPatients()

// Data Persistence
- saveToLocalStorage()
- loadFromLocalStorage()
- exportData()
- importData()
```

### 2. UI Interactions
```javascript
// Navigation
- smoothScroll()
- mobileMenuToggle()
- activePageHighlight()

// Animations
- initAnimations()
- scrollAnimations()
- hoverEffects()

// Forms
- validateForm()
- showNotification()
- clearForm()
```

### 3. Data Visualization
```javascript
// Charts
- patientStatistics()
- ageDistribution()
- genderChart()
- monthlyVisits()
```

### 4. Utility Functions
```javascript
// Helpers
- generateMedicalRecordNumber()
- formatDate()
- debounce()
- showLoading()
```

## Sumber Daya yang Dibutuhkan

### Gambar
1. **Hero Background**: Medis modern dengan peralatan canggih
2. **Dokter**: 6 foto dokter berbeda (akan diganti user)
3. **Fasilitas**: 4 foto fasilitas rumah sakit
4. **Galeri**: Foto-foto rumah sakit dari berbagai sudut

### Data Dummy
1. **Data Pasien**: 15-20 record pasien sample
2. **Profil Dokter**: 6 dokter dengan spesialisasi berbeda
3. **Fasilitas**: 8-10 layanan dengan deskripsi
4. **Statistik**: Data rumah sakit untuk visualisasi

### Konten Teks
1. **Tentang Rumah Sakit**: 300-500 kata
2. **Visi Misi**: Pernyataan formal
3. **Layanan**: Deskripsi setiap fasilitas
4. **Kontak**: Informasi lengkap

## Fitur Tambahan

### 1. Responsive Design
- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-friendly interface
- Optimized images

### 2. Accessibility
- ARIA labels
- Keyboard navigation
- High contrast mode
- Screen reader support

### 3. Performance
- Lazy loading images
- Minified CSS/JS
- Optimized animations
- Fast loading times

### 4. Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Teknologi yang Digunakan

### Frontend
- HTML5 Semantic
- CSS3 with Tailwind
- Vanilla JavaScript (ES6+)
- Local Storage API

### Libraries
- Anime.js (animations)
- Typed.js (typewriter effect)
- ECharts.js (data visualization)
- Splitting.js (text animations)
- Splide (carousels)

### Tools
- Responsive design
- Progressive enhancement
- Graceful degradation
- Cross-browser testing