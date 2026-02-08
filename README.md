# Scoreboard LKTI MATICS 2026

## 🎯 Cara Mengatur Posisi Logo

Untuk mengatur posisi logo, edit nilai di bagian `:root` pada file **style.css**:

### 1. Logo MATICS (Header)

```css
:root {
    /* ... */
    
    /* Posisi Logo MATICS - Sesuaikan nilai ini untuk mengatur posisi logo */
    --logo-position-x: 0px;  /* Positif = geser kanan, Negatif = geser kiri */
    --logo-position-y: 0px;  /* Positif = geser bawah, Negatif = geser atas */
}
```

### 2. Logo Universitas (Card Tim)

```css
:root {
    /* ... */
    
    /* Posisi Logo Universitas - Sesuaikan nilai ini untuk mengatur posisi logo universitas */
    --university-logo-x: 0px;  /* Positif = geser kanan, Negatif = geser kiri */
    --university-logo-y: 0px;  /* Positif = geser bawah, Negatif = geser atas */
}
```

### Contoh Penggunaan:

**Geser logo MATICS ke kanan 50px:**
```css
--logo-position-x: 50px;
--logo-position-y: 0px;
```

**Geser semua logo universitas ke kiri 10px dan ke atas 5px:**
```css
--university-logo-x: -10px;
--university-logo-y: -5px;
```

**Geser logo ke kanan 100px dan ke bawah 10px:**
```css
--logo-position-x: 100px;
--logo-position-y: 10px;
```

---

## 📝 Cara Mengubah Data Tim

Edit array `teamsData` di file **script.js** untuk mengubah informasi tim:

```javascript
const teamsData = [
    {
        id: "LKTI-001",
        name: "Nama Universitas",
        university: "Nama Universitas",
        logo: "logos/namafile.png",
        points: 950,
        members: ["Nama Anggota 1", "Nama Anggota 2", "Nama Anggota 3"]
    },
    // ... tim lainnya
];
```

---

## 📁 Struktur File

- `index.html` - Halaman utama scoreboard
- `style.css` - Styling dengan tema futuristik
- `script.js` - Logic dan data tim
- `logo-tema.png` - Logo MATICS (letakkan di folder utama)
- `logos/` - Folder untuk logo universitas

---

## 🚀 Cara Menggunakan

1. Letakkan file **logo-tema.png** (logo MATICS) di folder utama
2. Letakkan logo universitas di folder `logos/` dengan nama sesuai di script.js
3. Buka **index.html** di browser

---

## ⚙️ Fitur Live Update

Untuk mengaktifkan simulasi live update poin, uncomment baris di **script.js**:

```javascript
// Uncomment baris berikut untuk mengaktifkan simulasi live update
// simulateLiveUpdate();
```
