# PRD — Auréline Beauty Clinic Landing Page
**Product Requirements Document**
Version: 1.0 | Status: Ready for Development | Target: Lighthouse 100 across all metrics

---

## 1. RINGKASAN PROYEK

| Item | Detail |
|---|---|
| **Nama Proyek** | Auréline Beauty Clinic — Landing Page |
| **Tipe** | Static Landing Page (Marketing + Lead Generation) |
| **Tujuan Utama** | Konversi pengunjung → form konsultasi / WhatsApp redirect |
| **Target Skor** | Lighthouse: Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| **Tech Stack** | Astro 4.x + Tailwind CSS v3 + Vanilla JS (islands only) |
| **Hosting** | Vercel (Static Adapter) |
| **Deployment** | GitHub → Vercel CI/CD (auto-deploy on push to `main`) |
| **Domain Contoh** | `aureline.clinic` atau `aurelineclinic.id` |

---

## 2. TUJUAN BISNIS & SUCCESS METRICS

### Tujuan Bisnis
- Menghasilkan lead konsultasi gratis via form & WhatsApp
- Membangun brand authority Auréline di pencarian lokal Jakarta/Indonesia
- Terindeks sempurna oleh Google dan AI crawlers (ChatGPT, Perplexity, Gemini, dll)

### Key Metrics

| Metrik | Target |
|---|---|
| Lighthouse Performance | 100 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| Core Web Vitals — LCP | < 1.2s |
| Core Web Vitals — CLS | 0.0 (zero layout shift) |
| Core Web Vitals — INP | < 100ms |
| First Contentful Paint | < 0.8s |
| Time to Interactive | < 1.5s |
| Total Page Size | < 300KB (tanpa gambar) |
| Image WebP ratio | 100% |
| Structured Data errors | 0 |

---

## 3. TECH STACK & ARSITEKTUR

### 3.1 Core Stack

```
Framework   : Astro 4.x
  - Zero-JS by default (ship HTML only)
  - Island Architecture: JS hanya di komponen interaktif
  - Built-in Image optimization (@astrojs/image)
  - Built-in sitemap generation (@astrojs/sitemap)

Styling     : Tailwind CSS v3
  - Purge unused CSS (production build ~5–15KB CSS)
  - Custom design tokens (warna, font, spacing Auréline)
  - No runtime CSS-in-JS (zero overhead)

JavaScript  : Vanilla JS (island pattern, < 10KB total)
  - FAQ accordion
  - Before-After slider
  - Form validation + WhatsApp redirect
  - Lazy-load gambar tambahan

Fonts       : Google Fonts via <link preconnect>
  - Cormorant Garamond (400, 400i, 600)
  - Jost (300, 400, 500, 600)
  - Font-display: swap (no FOIT)

Images      : Astro Image component
  - Auto WebP/AVIF conversion
  - Responsive srcset otomatis
  - Explicit width + height (zero CLS)
  - Lazy loading semua gambar kecuali hero

Icons       : Inline SVG (zero HTTP request)
  - Tidak pakai icon font (eliminasi render blocking)

Deployment  : Vercel
  - @astrojs/vercel adapter (static mode)
  - Edge Network CDN global
  - Automatic HTTPS
  - Preview deployments per PR
```

### 3.2 Struktur Direktori

```
aureline-clinic/
├── public/
│   ├── robots.txt              ← AI crawlers policy
│   ├── llms.txt                ← AI LLM crawler instructions
│   ├── sitemap.xml             ← Auto-generated oleh Astro
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── og-image.jpg            ← Open Graph image (1200×630)
│   └── fonts/                  ← Self-hosted font fallback
│
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro    ← Head, meta, structured data inject
│   │
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Benefits.astro
│   │   │   ├── Testimonials.astro
│   │   │   ├── Services.astro
│   │   │   ├── HowItWorks.astro
│   │   │   ├── Gallery.astro
│   │   │   ├── FAQ.astro
│   │   │   └── CTAForm.astro
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.astro
│   │   │   ├── Card.astro
│   │   │   ├── BeforeAfterSlider.astro  ← island:visible
│   │   │   ├── FAQAccordion.astro       ← island:visible
│   │   │   ├── TestimonialCarousel.astro ← island:visible
│   │   │   └── WhatsAppFloat.astro
│   │   │
│   │   └── seo/
│   │       ├── SchemaOrg.astro          ← Inject semua schema
│   │       ├── MetaTags.astro
│   │       └── OpenGraph.astro
│   │
│   ├── data/
│   │   ├── services.ts          ← Data layanan (typed)
│   │   ├── testimonials.ts      ← Data testimoni
│   │   ├── faq.ts               ← Data FAQ
│   │   └── site.ts              ← Site config (nama, alamat, WA, dll)
│   │
│   ├── pages/
│   │   └── index.astro          ← Satu halaman utama
│   │
│   └── styles/
│       └── global.css           ← CSS variables + base reset
│
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## 4. PERFORMANCE REQUIREMENTS

### 4.1 Core Web Vitals Strategy

**LCP (Largest Contentful Paint) — Target: < 1.2s**
```
- Hero image: preload dengan <link rel="preload" as="image">
- Format AVIF dengan fallback WebP
- Ukuran hero mobile: max 400×600px, ~40KB
- Tidak ada render-blocking CSS atau JS di <head>
- Inline critical CSS (above-the-fold) langsung di <style> tag
- Defer semua script non-critical
```

**CLS (Cumulative Layout Shift) — Target: 0.0**
```
- Semua <img> wajib punya width + height attribute eksplisit
- Font: font-display: swap, define font-size + line-height di CSS sebelum load
- Tidak ada iklan, embed, atau dynamic content tanpa reserved space
- Skeleton placeholder untuk konten yang di-load belakangan
- Tidak ada animasi yang mengubah layout (hanya transform + opacity)
```

**INP (Interaction to Next Paint) — Target: < 100ms**
```
- Event handler hanya ditambahkan via island (lazy hydration)
- FAQ accordion: CSS-first (max-height transition), JS hanya untuk aria toggle
- Form submission: preventDefault + async fetch, no page reload
- Tidak ada heavy computation di main thread
- Web Workers untuk kalkulasi jika diperlukan
```

### 4.2 Asset Optimization

```
Images:
  - Format    : AVIF → WebP → JPEG fallback (via <picture>)
  - Hero      : preload, eager loading, fetchpriority="high"
  - Lainnya   : loading="lazy", decoding="async"
  - srcset    : 375w, 640w, 768w, 1024w, 1280w
  - sizes     : (max-width: 768px) 100vw, 50vw

Fonts:
  - <link rel="preconnect" href="https://fonts.googleapis.com">
  - <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  - font-display: swap
  - Subset: latin + latin-ext only (kurangi ~60% ukuran font)

CSS:
  - Tailwind purge: hanya class yang dipakai (~8–15KB gzipped)
  - Critical CSS inline di <head>
  - Non-critical CSS: media="print" + onload swap trick

JavaScript:
  - Total budget: < 30KB gzipped
  - Tidak ada jQuery, lodash, atau library besar
  - Code splitting per island component
  - Astro island directives:
    - client:visible  → FAQ, Carousel, Slider (load saat masuk viewport)
    - client:idle     → WhatsApp float (load saat browser idle)
    - client:media    → komponen mobile-only
```

### 4.3 Caching & CDN (Vercel)

```
Static assets    : Cache-Control: public, max-age=31536000, immutable
HTML pages       : Cache-Control: public, max-age=0, s-maxage=86400
API routes       : Cache-Control: no-store (jika ada)
Vercel Edge      : Otomatis CDN global, closest POP ke Jakarta
```

---

## 5. ACCESSIBILITY REQUIREMENTS (WCAG 2.1 AA)

### 5.1 Semantic HTML

```html
<!-- Struktur wajib -->
<header role="banner">        ← Logo only (no nav)
<main id="main-content">      ← Konten utama
  <section aria-labelledby="hero-heading">
    <h1 id="hero-heading">...</h1>
  </section>
  <!-- Setiap section punya aria-labelledby yang terhubung ke heading -->
</main>
<footer role="contentinfo">
```

**Heading hierarchy yang wajib dijaga:**
```
h1  → Hanya 1, di Hero section ("Kulit Sehat, Kamu yang Bersinar.")
h2  → Heading setiap section (Mengapa Auréline?, Layanan Unggulan, dll)
h3  → Sub-item dalam section (nama layanan, pertanyaan FAQ)
h4  → Detail dalam kartu (harga, durasi)
```

### 5.2 Color Contrast

| Pasangan Warna | Rasio | Status |
|---|---|---|
| Espresso `#2C1F1A` di atas Cream `#F9F5F1` | 14.5:1 | ✅ AAA |
| Ivory `#EFE8DE` di atas Espresso `#2C1F1A` | 12.8:1 | ✅ AAA |
| Gold `#C9A87C` di atas Espresso `#2C1F1A` | 4.6:1 | ✅ AA |
| Gold `#C9A87C` di atas Cream `#F9F5F1` | 2.9:1 | ⚠️ — hanya untuk dekoratif, bukan teks |
| Muted Taupe `#9C8A7E` di atas Cream `#F9F5F1` | 3.1:1 | ✅ AA Large text only |

> **Aturan:** `#9C8A7E` dan `#C9A87C` TIDAK BOLEH dipakai untuk body text di atas latar terang. Hanya untuk dekoratif, ikon, dan large text (≥ 18px bold / 24px regular).

### 5.3 Interactive Elements

```
Semua button dan link:
  - Minimum touch target: 44×44px
  - :focus-visible outline: 3px solid #C9A87C, offset 2px
  - Tidak mengandalkan warna saja sebagai indikator state
  - aria-label wajib untuk ikon-only button

Carousel/Slider:
  - aria-live="polite" untuk mengumumkan slide aktif
  - Tombol prev/next: aria-label="Testimonial sebelumnya / berikutnya"
  - Keyboard: Arrow keys untuk navigasi
  - Pause otomatis jika ada prefers-reduced-motion

FAQ Accordion:
  - button[aria-expanded="true/false"]
  - aria-controls menunjuk ke div konten
  - div konten: role="region", aria-labelledby ke button

Form:
  - Setiap input punya <label> eksplisit (bukan placeholder saja)
  - aria-required="true" untuk field wajib
  - aria-describedby untuk pesan error
  - Error state: border merah + ikon + teks error (bukan warna saja)

Images:
  - Hero model: alt="Klien Auréline dengan kulit glowing setelah perawatan"
  - Dekoratif: alt="" (empty, bukan dihilangkan)
  - Before-After: alt deskriptif untuk setiap foto
```

### 5.4 Motion & Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .before-after-slider { transition: none; }
  .carousel { scroll-behavior: auto; }
}
```

### 5.5 Keyboard Navigation

```
Tab order logis: Logo → Hero CTA → Benefit cards → Testimonial nav
→ Service cards → How-it-works → Gallery → FAQ items → Form fields
→ Submit → WhatsApp button → Footer links

Tidak ada keyboard trap
Semua modal/drawer punya focus trap saat terbuka
Skip link: <a href="#main-content" class="sr-only focus:not-sr-only">
  Langsung ke konten
</a>
```

---

## 6. SEO REQUIREMENTS

### 6.1 On-Page SEO

```
Title tag     : "Klinik Kecantikan Auréline Jakarta — Perawatan Kulit Profesional"
                (max 60 karakter)

Meta desc     : "Konsultasi gratis di Auréline Clinic Jakarta. Perawatan wajah,
                 acne treatment, laser, dan body care oleh dokter bersertifikat.
                 Hasil nyata, bukan filter."
                (max 160 karakter)

Canonical URL : <link rel="canonical" href="https://aureline.clinic/">

Hreflang      : <link rel="alternate" hreflang="id" href="https://aureline.clinic/">
                <link rel="alternate" hreflang="x-default" href="https://aureline.clinic/">

Robots        : <meta name="robots" content="index, follow, max-image-preview:large,
                max-snippet:-1, max-video-preview:-1">
```

### 6.2 Open Graph & Social

```html
<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://aureline.clinic/">
<meta property="og:title" content="Auréline Beauty Clinic — Perawatan Kulit Profesional Jakarta">
<meta property="og:description" content="Konsultasi gratis. Dokter bersertifikat. Hasil nyata.">
<meta property="og:image" content="https://aureline.clinic/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Auréline Beauty Clinic Jakarta">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Auréline Clinic">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@aurelineclinic">
<meta name="twitter:title" content="Auréline Beauty Clinic Jakarta">
<meta name="twitter:description" content="Konsultasi gratis. Dokter bersertifikat. Hasil nyata.">
<meta name="twitter:image" content="https://aureline.clinic/og-image.jpg">
```

### 6.3 Geo SEO (Local Search Optimization)

```html
<!-- Geo meta tags untuk lokal -->
<meta name="geo.region" content="ID-JK">
<meta name="geo.placename" content="Jakarta Selatan, DKI Jakarta, Indonesia">
<meta name="geo.position" content="-6.2297;106.8295">
<meta name="ICBM" content="-6.2297, 106.8295">

<!-- Language -->
<html lang="id">
```

**Konten lokal yang wajib ada dalam copy:**
- Sebut nama area spesifik: "Jakarta Selatan", "Sudirman", "SCBD area"
- Keywords lokal dalam heading: "klinik kecantikan Jakarta terpercaya"
- Google Business Profile terintegrasi via schema (lihat Section 7)
- NAP (Name, Address, Phone) konsisten di footer DAN dalam schema

---

## 7. STRUCTURED DATA / SCHEMA.ORG

> Semua schema di-inject via komponen `SchemaOrg.astro` menggunakan `<script type="application/ld+json">`. Tidak ada inline schema di HTML biasa.

### 7.1 Organization Schema (Halaman Utama — LENGKAP)

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://aureline.clinic/#organization",
  "name": "Auréline Beauty Clinic",
  "alternateName": ["Auréline Clinic", "Klinik Kecantikan Auréline"],
  "url": "https://aureline.clinic",
  "logo": {
    "@type": "ImageObject",
    "url": "https://aureline.clinic/logo.svg",
    "width": 200,
    "height": 60
  },
  "image": [
    "https://aureline.clinic/og-image.jpg",
    "https://aureline.clinic/images/clinic-exterior.jpg",
    "https://aureline.clinic/images/treatment-room.jpg"
  ],
  "description": "Klinik kecantikan profesional di Jakarta Selatan yang menawarkan perawatan wajah, acne treatment, laser rejuvenation, dan body care oleh dokter bersertifikat dengan teknologi terkini.",
  "foundingDate": "2020",
  "slogan": "Kecantikan yang tumbuh dari dalam.",
  "medicalSpecialty": "Dermatology",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Jenderal Sudirman No. 12",
    "addressLocality": "Jakarta Selatan",
    "addressRegion": "DKI Jakarta",
    "postalCode": "12190",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -6.2297,
    "longitude": 106.8295
  },
  "telephone": "+6281234567890",
  "email": "hello@aureline.clinic",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "19:00"
    }
  ],
  "priceRange": "Rp350.000 – Rp2.500.000",
  "currenciesAccepted": "IDR",
  "paymentAccepted": ["Cash", "Credit Card", "Debit Card", "Transfer Bank", "GoPay", "OVO"],
  "sameAs": [
    "https://www.instagram.com/aurelineclinic",
    "https://www.tiktok.com/@aurelineclinic",
    "https://g.page/aurelineclinic",
    "https://www.facebook.com/aurelineclinic"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+6281234567890",
      "contactType": "customer service",
      "contactOption": "TollFree",
      "areaServed": "ID",
      "availableLanguage": ["Indonesian", "English"]
    },
    {
      "@type": "ContactPoint",
      "url": "https://wa.me/6281234567890",
      "contactType": "customer service",
      "contactOption": "HearingImpairedSupported",
      "areaServed": "ID",
      "availableLanguage": "Indonesian"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Layanan Perawatan Auréline",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Facial Brightening",
          "description": "Perawatan untuk kulit kusam dan tidak merata, membantu mencerahkan dan meratakan warna kulit.",
          "procedureType": "Therapeutic"
        },
        "price": "350000",
        "priceCurrency": "IDR",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Acne Treatment",
          "description": "Penanganan jerawat aktif dan bekas jerawat dengan teknologi laser dan produk medis grade.",
          "procedureType": "Therapeutic"
        },
        "price": "550000",
        "priceCurrency": "IDR",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Laser Rejuvenation",
          "description": "Peremajaan kulit menggunakan teknologi laser terkini untuk mengurangi kerutan dan meratakan tekstur.",
          "procedureType": "Therapeutic"
        },
        "price": "1200000",
        "priceCurrency": "IDR",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalProcedure",
          "name": "Body Slimming",
          "description": "Perawatan pembentukan tubuh non-invasif menggunakan teknologi radiofrequency.",
          "procedureType": "Therapeutic"
        },
        "price": "850000",
        "priceCurrency": "IDR",
        "availability": "https://schema.org/InStock"
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "ratingCount": "247",
    "reviewCount": "189"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Sari Wijayanti"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "reviewBody": "Hasilnya luar biasa! Kulit saya jauh lebih cerah dalam 2 minggu setelah facial brightening.",
      "datePublished": "2025-03-15"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Dewi Rahayu"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "reviewBody": "Dokternya ramah, penjelasannya detail. Jerawat saya berkurang drastis setelah 3 sesi.",
      "datePublished": "2025-04-02"
    }
  ]
}
```

### 7.2 WebSite Schema + Sitelinks Search

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://aureline.clinic/#website",
  "url": "https://aureline.clinic",
  "name": "Auréline Beauty Clinic",
  "description": "Klinik kecantikan profesional Jakarta Selatan",
  "publisher": {
    "@id": "https://aureline.clinic/#organization"
  },
  "inLanguage": "id-ID",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://aureline.clinic/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

### 7.3 WebPage Schema

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://aureline.clinic/#webpage",
  "url": "https://aureline.clinic",
  "name": "Klinik Kecantikan Auréline Jakarta — Perawatan Kulit Profesional",
  "description": "Konsultasi gratis di Auréline Clinic Jakarta. Perawatan wajah, acne treatment, laser, dan body care oleh dokter bersertifikat.",
  "isPartOf": { "@id": "https://aureline.clinic/#website" },
  "about": { "@id": "https://aureline.clinic/#organization" },
  "primaryImageOfPage": {
    "@type": "ImageObject",
    "url": "https://aureline.clinic/og-image.jpg"
  },
  "datePublished": "2025-01-01",
  "dateModified": "2025-05-06",
  "inLanguage": "id-ID",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://aureline.clinic/"
      }
    ]
  }
}
```

### 7.4 FAQ Schema (auto-generate dari data/faq.ts)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah perawatan di Auréline aman untuk kulit sensitif?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, semua perawatan di Auréline disesuaikan dengan kondisi kulit masing-masing klien. Dokter kami akan melakukan analisis kulit terlebih dahulu sebelum menentukan treatment yang tepat."
      }
    },
    {
      "@type": "Question",
      "name": "Berapa lama hasil perawatan bisa terlihat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Untuk kebanyakan klien, perubahan mulai terlihat setelah 1–2 sesi pertama. Hasil optimal biasanya tercapai setelah 3–5 sesi tergantung kondisi kulit dan jenis treatment."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah perlu janji temu terlebih dahulu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, kami sarankan membuat janji temu terlebih dahulu agar waktu konsultasi Anda lebih terjadwal. Klik tombol konsultasi gratis atau hubungi kami via WhatsApp."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah ada efek samping setelah perawatan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Efek samping minimal dan sementara seperti kemerahan ringan mungkin terjadi setelah beberapa treatment. Dokter kami akan menjelaskan apa yang diharapkan sebelum prosedur dimulai."
      }
    },
    {
      "@type": "Question",
      "name": "Berapa biaya konsultasi pertama?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Konsultasi pertama di Auréline GRATIS tanpa syarat apapun. Tidak ada komitmen pembelian treatment."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah bisa bayar cicilan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, kami menerima pembayaran dengan kartu kredit (cicilan 0% untuk kartu tertentu), GoPay, dan OVO. Hubungi kami untuk detail program cicilan yang tersedia."
      }
    }
  ]
}
```

### 7.5 BreadcrumbList Schema (Otomatis)

Breadcrumb di-generate otomatis oleh komponen `SchemaOrg.astro` berdasarkan URL path. Untuk landing page satu halaman, breadcrumb minimal:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://aureline.clinic/"
    }
  ]
}
```

> **Untuk masa depan (jika ada halaman artikel/blog):** Komponen `BreadcrumbSchema.astro` akan otomatis generate dari prop `segments: [{name, url}]` sehingga setiap halaman baru tidak perlu konfigurasi manual.

### 7.6 Article Schema (untuk halaman portofolio/artikel di masa depan)

> Disiapkan sekarang agar siap pakai saat halaman artikel ditambahkan.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://aureline.clinic/artikel/[slug]/#article",
  "headline": "[Judul Artikel]",
  "description": "[Deskripsi artikel]",
  "image": {
    "@type": "ImageObject",
    "url": "https://aureline.clinic/images/artikel/[slug]-og.jpg",
    "width": 1200,
    "height": 630
  },
  "author": {
    "@type": "Person",
    "name": "dr. [Nama Dokter]",
    "url": "https://aureline.clinic/dokter/[slug]"
  },
  "publisher": {
    "@id": "https://aureline.clinic/#organization"
  },
  "datePublished": "[ISO 8601 date]",
  "dateModified": "[ISO 8601 date]",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://aureline.clinic/artikel/[slug]/"
  },
  "articleSection": "Perawatan Kulit",
  "inLanguage": "id-ID",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://aureline.clinic/" },
      { "@type": "ListItem", "position": 2, "name": "Artikel", "item": "https://aureline.clinic/artikel/" },
      { "@type": "ListItem", "position": 3, "name": "[Judul Artikel]", "item": "https://aureline.clinic/artikel/[slug]/" }
    ]
  }
}
```

---

## 8. AI CRAWLER OPTIMIZATION

### 8.1 robots.txt — Semua Crawler Diizinkan

```txt
# robots.txt — Auréline Beauty Clinic
# https://aureline.clinic/robots.txt

# Standard Search Engines
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

User-agent: DuckDuckBot
Allow: /

# AI Language Model Crawlers — EXPLICITLY ALLOWED
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: YouBot
Allow: /

User-agent: Diffbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

# General fallback
User-agent: *
Allow: /
Disallow: /api/
Disallow: /_astro/

Sitemap: https://aureline.clinic/sitemap.xml
Sitemap: https://aureline.clinic/sitemap-index.xml
```

### 8.2 llms.txt — AI LLM Instructions

> File `llms.txt` adalah standar emerging untuk memberikan instruksi spesifik ke AI crawlers tentang cara memahami konten website.

```markdown
# Auréline Beauty Clinic

> Auréline adalah klinik kecantikan profesional berbasis di Jakarta Selatan, Indonesia,
  yang menyediakan perawatan kulit medis-estetik oleh dokter bersertifikat.

## Tentang Klinik

Auréline Beauty Clinic didirikan tahun 2020 dengan misi memberikan perawatan kulit
berkualitas tinggi dengan pendekatan personal. Semua treatment dilakukan oleh dokter
bersertifikat dengan standar keamanan medis tertinggi.

## Layanan Utama

- **Facial Brightening** — Perawatan pencerah kulit untuk kulit kusam, mulai Rp350.000
- **Acne Treatment** — Penanganan jerawat aktif dan bekas jerawat, mulai Rp550.000
- **Laser Rejuvenation** — Peremajaan kulit dengan teknologi laser, mulai Rp1.200.000
- **Body Slimming** — Pembentukan tubuh non-invasif, mulai Rp850.000

## Informasi Kontak

- Alamat: Jl. Jenderal Sudirman No. 12, Jakarta Selatan 12190
- WhatsApp: +62 812 3456 7890
- Email: hello@aureline.clinic
- Jam Operasional: Senin–Sabtu, 09.00–19.00 WIB

## Konsultasi

Konsultasi pertama GRATIS. Tidak ada komitmen. Hubungi via WhatsApp atau isi form
di website untuk menjadwalkan konsultasi.

## Rating & Ulasan

Rating 4.9/5 dari 247 ulasan Google. 500+ klien puas sejak 2020.

## Halaman Penting

- [Beranda](https://aureline.clinic/)
- [Layanan](https://aureline.clinic/#layanan)
- [Tentang Kami](https://aureline.clinic/#tentang)
- [FAQ](https://aureline.clinic/#faq)
- [Kontak](https://aureline.clinic/#kontak)
```

### 8.3 Sitemap XML (Auto-generated oleh Astro)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://aureline.clinic/</loc>
    <lastmod>2025-05-06</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://aureline.clinic/og-image.jpg</image:loc>
      <image:title>Auréline Beauty Clinic Jakarta</image:title>
      <image:caption>Klinik kecantikan profesional di Jakarta Selatan</image:caption>
    </image:image>
  </url>
</urlset>
```

---

## 9. FORM & WHATSAPP INTEGRATION

### 9.1 Form Fields

| Field | Type | Validasi | aria |
|---|---|---|---|
| Nama Lengkap | text | Required, min 2 char | aria-required, aria-label |
| Nomor WhatsApp | tel | Required, format +62/08xx | aria-required, aria-describedby |
| Concern Kulit | select | Required | aria-required |

**Opsi Concern Kulit (dropdown):**
- Pilih concern utama kulit Anda...
- Kulit Kusam / Tidak Merata
- Jerawat Aktif / Bekas Jerawat
- Kerutan / Tanda Penuaan
- Pori-Pori Besar
- Kulit Kering / Dehidrasi
- Pembentukan Tubuh
- Lainnya

### 9.2 WhatsApp Redirect Logic

```javascript
// Setelah submit form, redirect ke WhatsApp dengan pesan pre-filled
function buildWhatsAppURL(data) {
  const phone = "6281234567890"; // tanpa +
  const message = encodeURIComponent(
    `Halo Auréline Clinic! 👋\n\n` +
    `Saya ${data.nama} ingin konsultasi gratis.\n` +
    `Concern kulit saya: ${data.concern}\n\n` +
    `Mohon bantu jadwalkan konsultasinya ya 🙏`
  );
  return `https://wa.me/${phone}?text=${message}`;
}

// Submit handler
async function handleSubmit(event) {
  event.preventDefault();
  
  // Validasi
  if (!validateForm()) return;
  
  // Analytics event (jika ada Google Analytics)
  gtag('event', 'generate_lead', {
    event_category: 'form',
    event_label: 'consultation_form'
  });
  
  // Redirect ke WhatsApp
  window.open(buildWhatsAppURL(formData), '_blank', 'noopener,noreferrer');
}
```

### 9.3 WhatsApp Float Button (Mobile)

```
- Muncul setelah scroll 300px dari atas
- Fixed position: bottom-right (bottom: 20px, right: 20px)
- Z-index: 9999
- Ukuran: 56×56px (touch-friendly)
- Ikon WhatsApp SVG inline
- Animasi: pulse ring hijau (agar menarik perhatian)
- aria-label: "Chat via WhatsApp"
- client:idle (load setelah halaman interaktif)
```

---

## 10. BEST PRACTICES CHECKLIST

### 10.1 Security Headers (via vercel.json)

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(self), interest-cohort=()"
        },
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains; preload"
        }
      ]
    },
    {
      "source": "/fonts/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/_astro/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 10.2 General Best Practices

```
✅ HTTPS enforced (Vercel otomatis)
✅ HTTP/2 (Vercel default)
✅ Tidak ada mixed content (semua asset HTTPS)
✅ Tidak ada console errors di production
✅ Tidak ada deprecated API
✅ Tidak ada third-party cookies (kecuali analytics jika dipilih)
✅ document.write() tidak digunakan
✅ Semua link eksternal: rel="noopener noreferrer"
✅ Form action tidak pakai GET (data sensitif)
✅ Input type="tel" untuk nomor telepon
✅ autocomplete attribute di semua input form
✅ Tidak ada passive event listener warnings
✅ Favicon lengkap: .ico, .svg, apple-touch-icon, manifest
```

### 10.3 Web App Manifest

```json
{
  "name": "Auréline Beauty Clinic",
  "short_name": "Auréline",
  "description": "Klinik kecantikan profesional Jakarta Selatan",
  "start_url": "/",
  "display": "browser",
  "background_color": "#F9F5F1",
  "theme_color": "#2C1F1A",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

---

## 11. DEPLOYMENT & CI/CD

### 11.1 Vercel Configuration (astro.config.mjs)

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel/static';

export default defineConfig({
  site: 'https://aureline.clinic',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  integrations: [
    tailwind(),
    sitemap({
      changefreq: 'monthly',
      priority: 1.0,
      lastmod: new Date(),
    }),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
```

### 11.2 Environment Variables

```bash
# .env.local (tidak di-commit ke git)
PUBLIC_WHATSAPP_NUMBER=6281234567890
PUBLIC_CLINIC_NAME=Auréline Beauty Clinic
PUBLIC_GA_ID=G-XXXXXXXXXX          # Google Analytics (opsional)
```

### 11.3 GitHub Actions (opsional, untuk validasi pre-deploy)

```yaml
# .github/workflows/quality-check.yml
name: Quality Check

on: [push, pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npm run build
      - name: Validate Structured Data
        run: npx schema-dts-check dist/
      - name: Check broken links
        run: npx broken-link-checker https://aureline-preview.vercel.app
```

---

## 12. DEFINITION OF DONE

Landing page dianggap **selesai dan siap production** jika memenuhi semua kriteria ini:

### Performance
- [ ] Lighthouse Performance ≥ 100
- [ ] LCP < 1.2s (diukur di PageSpeed Insights, mobile)
- [ ] CLS = 0.0
- [ ] INP < 100ms
- [ ] Total transfer size < 500KB (termasuk gambar teroptimasi)

### Accessibility
- [ ] Lighthouse Accessibility = 100
- [ ] Zero errors di axe DevTools
- [ ] Keyboard navigation berfungsi penuh tanpa mouse
- [ ] Screen reader test lulus (NVDA atau VoiceOver)

### SEO
- [ ] Lighthouse SEO = 100
- [ ] Semua meta tag lengkap
- [ ] Google Rich Results Test: 0 errors, semua schema valid
- [ ] Sitemap terindeks di Google Search Console
- [ ] robots.txt dapat diakses publik

### AI Optimization
- [ ] robots.txt mengizinkan semua AI crawlers
- [ ] llms.txt tersedia di root domain
- [ ] Schema.org valid dan lengkap (Rich Results Test)

### Best Practices
- [ ] Lighthouse Best Practices = 100
- [ ] Zero console errors
- [ ] Semua security headers terpasang (verifikasi via securityheaders.com)
- [ ] HTTPS enforced, no mixed content
- [ ] All external links: rel="noopener noreferrer"

### Fungsionalitas
- [ ] Form validasi berjalan (nama, nomor WA, concern)
- [ ] WhatsApp redirect dengan pesan pre-filled
- [ ] FAQ accordion buka/tutup dengan keyboard
- [ ] Before-After slider berfungsi di touch & mouse
- [ ] WhatsApp float button muncul setelah scroll

---

*PRD ini adalah dokumen hidup. Update setiap kali ada perubahan requirement.*
*Versi: 1.0 | Author: Design & Dev Team | Last updated: 2025-05-06*
