# Nota Sihat

Nota Sihat ialah platform pendidikan kesihatan awam yang menyediakan nota ringkas dan mudah difahami mengenai pencegahan penyakit berjangkit dan tidak berjangkit.

## Ciri utama

- Reka bentuk responsif untuk telefon pintar, tablet dan komputer.
- Carian dalaman yang mencari tajuk serta kandungan nota di seluruh laman.
- Mod cerah dan mod gelap dengan pilihan tema disimpan dalam pelayar.
- Tema gelap boleh mengikuti tetapan paparan sistem jika pengguna belum memilih tema sendiri.
- Imej WebP yang dioptimumkan dan lazy loading untuk imej yang sesuai.
- CSS dan JavaScript asli tanpa kebergantungan Bootstrap.

## Struktur fail utama

```text
nota-sihat/
├── index.html
├── index.js                 # Navigasi mudah alih dan tahun hak cipta
├── data/
│   └── search-index.json    # Data indeks untuk carian laman
├── css/
│   ├── header.css           # Header, navigasi, carian, banner dan butang tema
│   ├── main.css             # Token warna, kandungan utama, kad dan utiliti layout
│   ├── footer.css           # Reka bentuk footer
│   └── table.css            # Jadual responsif dan moden
├── js/
│   ├── dark-mode.js         # Logik mod cerah/gelap dan simpanan pilihan tema
│   └── search.js            # Algoritma carian dalaman dan paparan hasil
├── assets/
│   ├── images/
│   └── favicon/
└── pages/                   # Halaman nota dan maklumat
```

## Teknologi

- HTML5
- CSS3 (CSS Grid, Flexbox dan custom properties)
- JavaScript asli
- `localStorage` untuk menyimpan pilihan tema

## Jalankan secara setempat

Buka `index.html` melalui pelayan web statik seperti Live Server, atau deploy folder projek ke GitHub Pages, Vercel atau hosting statik yang lain.

## Pautan

- Live Demo: https://nota-sihat-website.vercel.app/
- Domain: https://nota-sihat.com/
