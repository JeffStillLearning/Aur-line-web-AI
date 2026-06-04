# 🌸 Auréline Beauty Clinic — UI Design Document
### Landing Page Design Specification (Mobile-First)

---

## 🎨 Design System

### Brand Identity

| Elemen | Nilai |
|---|---|
| **Nama Brand** | Auréline |
| **Tagline** | *"Kecantikan yang tumbuh dari dalam."* |
| **Tone** | Mewah · Feminin · Terpercaya · Modern |
| **Aesthetic Direction** | Luxury Soft Organic — bukan klinik steril, tapi sanctuary kecantikan |

---

### Palet Warna

```
Primary     → #C9A87C  (Champagne Gold)
Secondary   → #EFE8DE  (Warm Ivory)
Accent      → #8B6F5E  (Rosewood Brown)
Dark        → #2C1F1A  (Espresso)
Neutral     → #F9F5F1  (Cream White)
Muted Text  → #9C8A7E  (Warm Taupe)
CTA Button  → #C9A87C  → hover: #A88A60
```

> **Prinsip Warna:** Latar belakang didominasi Cream White dan Warm Ivory. Gold dipakai hanya untuk elemen penting (CTA, highlight, border dekoratif). Tidak ada warna cerah mencolok.

---

### Tipografi

| Peran | Font | Ukuran (Mobile) | Ukuran (Desktop) |
|---|---|---|---|
| **Display / Hero Title** | Cormorant Garamond (Italic) | 36–44px | 64–72px |
| **Heading Section** | Cormorant Garamond (Regular) | 26–30px | 40–48px |
| **Subheading** | Jost (Medium 500) | 14–16px | 16–18px |
| **Body Text** | Jost (Light 300) | 14px | 15px |
| **CTA Button** | Jost (SemiBold 600) | 14px | 15px |
| **Label / Tag** | Jost (Regular, Letter-spaced) | 11px | 12px |

> **Karakter Font:** Cormorant memberikan kesan elegan dan high-fashion. Jost sebagai pasangannya terasa modern dan bersih. Kombinasi ini menghindari kesan klinik generik.

---

### Spacing & Radius

```
Base unit       : 8px
Section padding : 64px top/bottom (mobile: 48px)
Content padding : 20px horizontal (mobile)
Card radius     : 16px
Button radius   : 40px (pill shape)
Image radius    : 12px
```

---

### Komponen Tombol

**CTA Utama (Primary Button)**
```
Background  : #C9A87C (Champagne Gold)
Text        : #2C1F1A (Espresso)
Padding     : 16px 32px
Border      : none
Radius      : 40px
Font        : Jost SemiBold 14px, letter-spacing 1.5px, uppercase
Shadow      : 0 4px 20px rgba(201,168,124,0.35)
Hover       : Background #A88A60, slight scale-up (1.02)
```

**CTA Sekunder (Ghost Button)**
```
Background  : transparent
Text        : #C9A87C
Border      : 1.5px solid #C9A87C
Padding     : 14px 28px
Radius      : 40px
Hover       : Fill gold, text espresso
```

---

### Ikonografi & Ornamen

- Gunakan ikon **line art** tipis (stroke weight 1–1.5px), bukan solid
- Tambahkan **ornamen garis lengkung emas** sebagai separator antar section
- Motif **daun botanical / bunga halus** sebagai background texture (opacity rendah, 4–8%)
- Foto: tone hangat, skin-tone natural, pencahayaan studio soft

---
---

## 📱 Layout Wireframe — Section by Section

---

## 1. HERO SECTION

**Tujuan:** Tangkap perhatian, sampaikan nilai utama, dorong aksi pertama.

```
┌─────────────────────────────┐
│  [LOGO: Auréline]           │  ← Logo di tengah, tipis elegant
│                             │
│  ─── ✦ ───                  │  ← ornamen pemisah emas
│                             │
│  [FOTO HERO — full width]   │  ← Model dengan kulit glowing,
│  overlay gradient bawah     │     latar putih/krem hangat
│                             │
│  *Kulit Sehat,              │  ← Display font, italic
│   Kamu yang Bersinar.*      │     warna Espresso
│                             │
│  Perawatan kulit terpercaya │  ← Subheading, Jost Light
│  dengan teknologi terkini   │
│  & sentuhan profesional.    │
│                             │
│  [ KONSULTASI GRATIS →  ]  │  ← CTA Primary (gold pill button)
│                             │
│  [ Lihat Layanan Kami ↓ ]  │  ← CTA Ghost button
│                             │
│  ✦ 500+ Klien Puas          │  ← Social proof micro-tag
│    ⭐⭐⭐⭐⭐ 4.9/5            │     di bawah CTA
└─────────────────────────────┘
```

**Detail Desain:**
- Foto hero mengisi 60–65% tinggi layar
- Gradient overlay: `transparent → #F9F5F1` dari atas ke bawah (bawah foto ke teks)
- Tidak ada navbar/hamburger — hanya logo di atas, subtle dan bersih
- Teks muncul dengan animasi **fade-in + slide up** saat halaman load

---

## 2. BENEFIT SINGKAT

**Tujuan:** Jawab "kenapa harus pilih Auréline?" dalam 3 detik.

```
┌─────────────────────────────┐
│                             │
│  Mengapa Auréline?          │  ← Heading section
│                             │
│  ┌──────┐ ┌──────┐ ┌──────┐│
│  │  🌿  │ │  ✨  │ │  🛡️  ││  ← 3 ikon line art
│  │      │ │      │ │      ││     horizontal scroll
│  │Bahan │ │Hasil │ │Dokter││     di mobile
│  │Alami │ │Nyata │ │Terser││
│  │      │ │      │ │tifikas│
│  │Produk│ │Bukan │ │i     ││
│  │premium│ │filter│ │resmi ││
│  └──────┘ └──────┘ └──────┘│
│                             │
│  ─── ✦ ───                  │
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#EFE8DE` (Warm Ivory) — berbeda dari hero menciptakan ritme visual
- 3 kartu benefit dalam **horizontal scroll** di mobile, grid 3 kolom di desktop
- Kartu: background putih, shadow lembut, border-radius 16px
- Ikon: line art gold, ukuran 32px
- Teks kartu: heading Jost Medium, deskripsi 2 baris Jost Light

---

## 3. SOCIAL PROOF / TESTIMONIAL

**Tujuan:** Bangun kepercayaan dengan bukti nyata dari klien.

```
┌─────────────────────────────┐
│                             │
│  Apa kata mereka?           │  ← Heading
│                             │
│  ┌───────────────────────┐  │
│  │ ⭐⭐⭐⭐⭐             │  │
│  │                       │  │
│  │ "Hasilnya luar biasa! │  │  ← Testimonial card 1
│  │  Kulit saya jauh      │  │    (swipeable carousel)
│  │  lebih cerah dalam    │  │
│  │  2 minggu."           │  │
│  │                       │  │
│  │ 🖼️ [Foto klien]       │  │  ← Avatar foto kecil
│  │ Sari W., 28 th        │  │
│  │ Jakarta Selatan       │  │
│  └───────────────────────┘  │
│                             │
│  ● ○ ○  (indikator swipe)   │
│                             │
│  ┌───────────────────────┐  │
│  │ 500+      4.9/5       │  │  ← Stats bar
│  │ Klien     Rating      │  │
│  │ Puas      Google      │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#F9F5F1` (Cream White)
- Kartu testimonial: shadow `0 8px 32px rgba(44,31,26,0.08)`
- Carousel swipe gestur di mobile, panah navigasi di desktop
- Stats bar: background `#2C1F1A` (Espresso), teks `#C9A87C` (Gold) — kontras dramatis
- Foto klien: avatar lingkaran 48px, border gold 2px

---

## 4. LAYANAN / PRODUK UTAMA

**Tujuan:** Tunjukkan apa yang ditawarkan, dorong ke konsultasi.

```
┌─────────────────────────────┐
│                             │
│  Layanan Unggulan           │  ← Heading
│  Kami                       │
│                             │
│  ┌───────────────────────┐  │
│  │ [FOTO treatment]      │  │  ← Layanan 1
│  │ ───────────────────   │  │
│  │ Facial Brightening    │  │
│  │ ★ Paling Populer      │  │  ← Badge gold
│  │                       │  │
│  │ Untuk kulit kusam &   │  │
│  │ tidak merata.         │  │
│  │                       │  │
│  │ Mulai dari Rp 350.000 │  │  ← Harga
│  │                       │  │
│  │ [ Pesan Sekarang → ] │  │  ← CTA per kartu
│  └───────────────────────┘  │
│                             │
│  [Kartu Layanan 2]          │  ← Acne Treatment
│  [Kartu Layanan 3]          │  ← Laser Rejuvenation
│  [Kartu Layanan 4]          │  ← Body Slimming
│                             │
│  [ Lihat Semua Layanan ]   │  ← Ghost button
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#EFE8DE`
- Kartu vertikal penuh di mobile, grid 2 kolom di tablet, 4 kolom di desktop
- Foto treatment: aspect ratio 4:3, object-fit cover, radius 12px atas saja
- Badge "Paling Populer": background gold, teks espresso, pill shape kecil
- Harga: font Cormorant, italic, ukuran lebih besar
- Hover kartu: subtle lift (translateY -4px) + shadow lebih dalam

---

## 5. CARA KERJA / ALUR PERAWATAN

**Tujuan:** Hilangkan keraguan, tunjukkan prosesnya mudah dan aman.

```
┌─────────────────────────────┐
│                             │
│  Mudah. Aman. Terpercaya.   │  ← Heading (3 kata kunci)
│                             │
│  Bagaimana alurnya?         │  ← Subheading
│                             │
│  ●─────────────────────     │
│  │                          │
│  ①  KONSULTASI              │  ← Step 1
│     Gratis, tanpa           │
│     komitmen.               │
│                             │
│  ●─────────────────────     │
│  ②  ANALISIS KULIT          │  ← Step 2
│     Dokter kami periksa     │
│     kondisi kulitmu.        │
│                             │
│  ●─────────────────────     │
│  ③  PERAWATAN               │  ← Step 3
│     Treatment sesuai        │
│     kebutuhanmu.            │
│                             │
│  ●─────────────────────     │
│  ④  HASIL & FOLLOW UP       │  ← Step 4
│     Pantau perkembangan     │
│     kulitmu bersama kami.   │
│                             │
│  [ Mulai Konsultasi → ]    │  ← CTA muncul lagi di sini
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#F9F5F1`
- Timeline vertikal di mobile — bullet lingkaran emas dengan garis penghubung tipis
- Nomor step: ukuran 40px, Cormorant Italic, warna Gold transparan (30%) sebagai background dekoratif
- Animasi: setiap step muncul dengan **scroll-triggered fade-in** (stagger 150ms)
- CTA di bagian bawah section: memastikan pengguna yang sudah yakin langsung bisa action

---

## 6. GALERI / BUKTI HASIL (Before–After)

**Tujuan:** Bukti visual nyata, bangun keyakinan visual.

```
┌─────────────────────────────┐
│                             │
│  Transformasi Nyata         │  ← Heading
│  dari Klien Kami            │
│                             │
│  ┌───────────┬───────────┐  │
│  │  SEBELUM  │  SESUDAH  │  │  ← Before-After 1
│  │  [foto]   │  [foto]   │  │    dengan slider drag
│  │           │           │  │    (swipe di mobile)
│  └───────────┴───────────┘  │
│  ↕ drag untuk bandingkan    │  ← Micro-instruction
│                             │
│  "Facial Brightening        │
│   — 3 Sesi"                 │  ← Label treatment
│                             │
│  ○ ─ ● ─ ○  (navigasi)     │
│                             │
│  ┌─────────┬─────────┐      │
│  │[Foto 1] │[Foto 2] │      │  ← Grid hasil galeri
│  ├─────────┼─────────┤      │    (thumbnail 2x2)
│  │[Foto 3] │[Foto 4] │      │
│  └─────────┴─────────┘      │
│                             │
│  [ Lihat Lebih Banyak ]    │
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#2C1F1A` (Espresso Dark) — kontras kuat untuk menonjolkan foto kulit
- Heading di section ini: warna `#EFE8DE` (Ivory)
- Before-After: slider interaktif dengan handle gold di tengah
- Grid galeri: gap 4px, tanpa radius (edge-to-edge feel), hover overlay gold tipis
- Label foto: pill tag gold, font Jost 11px uppercase

---

## 7. FAQ

**Tujuan:** Jawab keberatan umum, kurangi hambatan konversi.

```
┌─────────────────────────────┐
│                             │
│  Pertanyaan yang            │  ← Heading
│  Sering Ditanyakan          │
│                             │
│  ┌───────────────────────┐  │
│  │ Apakah perawatan      │  │  ← Pertanyaan 1 (collapsed)
│  │ aman untuk kulit      │  │
│  │ sensitif?          ∨  │  │  ← expand icon
│  └───────────────────────┘  │
│                             │
│  ┌───────────────────────┐  │
│  │ Berapa lama hasil     │  │  ← Pertanyaan 2 (expanded)
│  │ terlihat?          ∧  │  │
│  │ ─────────────────     │  │
│  │ Untuk kebanyakan      │  │  ← Jawaban muncul
│  │ klien, perubahan      │  │
│  │ terlihat setelah      │  │
│  │ 1–2 sesi pertama.     │  │
│  └───────────────────────┘  │
│                             │
│  [FAQ 3] [FAQ 4] [FAQ 5]    │
│                             │
│  Masih ada pertanyaan?      │
│  [ Chat WhatsApp →  ]      │  ← WhatsApp CTA (hijau ikon WA)
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#EFE8DE`
- Accordion item: border bawah `1px solid rgba(201,168,124,0.3)`
- Icon expand/collapse: chevron gold yang berotasi saat toggle (CSS transition 300ms)
- Jawaban muncul dengan animasi **max-height transition** (smooth expand)
- Tombol WhatsApp: background `#25D366`, teks putih, ikon WA sebelah kiri teks
- 5–6 pertanyaan yang paling sering muncul

**Daftar FAQ yang Direkomendasikan:**
1. Apakah perawatan aman untuk kulit sensitif?
2. Berapa lama hasil bisa terlihat?
3. Apakah perlu janji temu terlebih dahulu?
4. Apakah ada efek samping?
5. Berapa biaya konsultasi awal?
6. Apakah bisa bayar cicilan?

---

## 8. CTA FINAL + FORM / WHATSAPP

**Tujuan:** Konversi terakhir — pengguna yang scroll sampai bawah adalah yang paling interested.

```
┌─────────────────────────────┐
│                             │
│  ✦                          │  ← Ornamen emas
│                             │
│  Siap Merawat Kulitmu?      │  ← Heading besar, Cormorant
│                             │
│  Konsultasi pertama gratis. │  ← Value proposition
│  Tanpa komitmen.            │
│                             │
│  ┌───────────────────────┐  │
│  │ 👤 Nama Lengkap       │  │  ← Input field
│  └───────────────────────┘  │
│                             │
│  ┌───────────────────────┐  │
│  │ 📱 Nomor WhatsApp     │  │  ← Input field
│  └───────────────────────┘  │
│                             │
│  ┌───────────────────────┐  │
│  │ 💬 Concern kulitmu    │  │  ← Dropdown / Select
│  │ (pilih satu)      ▾   │  │
│  └───────────────────────┘  │
│                             │
│  [ KONSULTASI GRATIS →  ]  │  ← CTA Primary (full width)
│                             │
│  ─── atau ───               │
│                             │
│  [ 💬 Chat Langsung        ]│  ← WhatsApp button
│  [    via WhatsApp         ]│     (full width, hijau)
│                             │
│  🔒 Data kamu aman bersama  │  ← Trust signal
│     kami. No spam.          │
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#2C1F1A` (Espresso Dark) — memberi perasaan eksklusif di akhir
- Heading: `#EFE8DE` Ivory, Cormorant Italic 36px
- Input field: background `rgba(255,255,255,0.08)`, border `1px solid rgba(201,168,124,0.4)`, teks `#EFE8DE`, radius 12px
- Input focus: border berubah gold solid, glow effect `0 0 0 3px rgba(201,168,124,0.2)`
- Form 3 field saja — tidak lebih (friction minimal)
- Trust signal: ikon kunci, Jost Light 12px, warna muted gold

---

## 9. FOOTER

```
┌─────────────────────────────┐
│                             │
│  [LOGO Auréline]            │
│  *Kecantikan yang tumbuh    │
│   dari dalam.*              │
│                             │
│  📍 Jl. Sudirman No. 12,   │
│     Jakarta Selatan         │
│  📞 +62 812 3456 7890       │
│  🕐 Senin–Sabtu, 09–19.00   │
│                             │
│  [Instagram] [TikTok]       │  ← Ikon sosmed kecil
│  [Google Maps]              │
│                             │
│  ─────────────────────────  │
│  © 2025 Auréline Clinic.    │
│  All rights reserved.       │
└─────────────────────────────┘
```

**Detail Desain:**
- Background: `#1A1210` (lebih gelap dari Espresso)
- Semua teks: opacity 60–80% dari Ivory
- Logo: versi putih/ivory
- Sosmed ikon: line art 20px, hover gold

---
---

## 📐 Responsive Behavior

| Breakpoint | Layout |
|---|---|
| **Mobile** `< 768px` | 1 kolom, full width, semua section stacked |
| **Tablet** `768–1024px` | 2 kolom untuk kartu layanan & benefit |
| **Desktop** `> 1024px` | 4 kolom layanan, 3 kolom benefit, max-width 1280px centered |

**Mobile-First Priorities:**
- Semua CTA button: minimum 48px tinggi (thumb-friendly)
- Font minimum 14px body
- Carousel/swipe untuk galeri dan testimonial
- Sticky bottom bar WhatsApp di mobile (fixed, muncul setelah scroll hero)

---

## 🌀 Animasi & Micro-Interaction

| Elemen | Animasi |
|---|---|
| Hero teks | Fade-in + slide-up (0.6s ease-out) |
| Section heading | Fade-in dari kiri saat masuk viewport |
| Kartu layanan/benefit | Stagger fade-in (0ms, 100ms, 200ms, 300ms) |
| CTA button | Scale 1.02 + shadow dalam pada hover |
| FAQ accordion | Max-height expand (300ms ease) |
| Before-After slider | Drag dengan inertia, handle snap back |
| Ornamen gold | Subtle shimmer/shine animation (3s loop) |

---

## ✅ Checklist Desain Final

- [ ] Satu tujuan utama per halaman (konsultasi gratis)
- [ ] Tidak ada navigasi menu yang ramai
- [ ] CTA muncul di: Hero, Cara Kerja, FAQ, CTA Final (4 kali)
- [ ] Copy singkat dan mudah dipindai (headline + 2–3 baris maks per blok)
- [ ] Bukti visual relevan: before-after, foto klien, rating
- [ ] Mobile-first: semua layout dimulai dari 375px width
- [ ] WhatsApp terintegrasi (FAQ + CTA Final)
- [ ] Form sesimpel mungkin: 3 field saja
- [ ] Trust signals: sertifikasi dokter, rating Google, enkripsi data

---

*Dokumen ini adalah spesifikasi desain UI murni untuk Auréline Beauty Clinic Landing Page.*  
*Versi: 1.0 | Dibuat untuk keperluan desain, bukan implementasi kode.*
