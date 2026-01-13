# 📖 Dokumentasi IMK - Habiter (Habit Tracker)

Dokumentasi ini menjelaskan bagaimana website **Habiter** mengimplementasikan prinsip-prinsip desain **Interaksi Manusia dan Komputer (IMK)**.

---

## 📋 Informasi Umum

| Item | Detail |
|:---|:---|
| **Nama Aplikasi** | Habiter |
| **Teknologi** | HTML5, CSS3, Vanilla JavaScript |
| **Penyimpanan Data** | localStorage (Client-side) |
| **Target Platform** | Mobile-first, Responsive |

---

## 1️⃣ Prinsip Desain Grafis

### 1.1 Visual Hierarchy (Hierarki Visual)

> **Definisi**: Pengaturan elemen berdasarkan tingkat kepentingan untuk mengarahkan perhatian pengguna.

| Elemen | Ukuran/Penekanan | Justifikasi |
|:---|:---|:---|
| Progress Ring (100%) | Besar, Warna Aksen Terang | Fokus utama - menunjukkan pencapaian harian |
| Judul "Your Habits" | Medium, Bold | Pemisah seksi yang jelas |
| Streak & Done Stats | Kecil, Ikon + Angka | Informasi pendukung |

**Screenshot - Empty State (Visual Hierarchy):**

![Empty State](./dokumentasi/doc_empty_state_1767879764441.png)

### 1.2 Contrast (Kontras)

| Aspek | Implementasi |
|:---|:---|
| **Background** | Dark (`#0f1115`) |
| **Text Primary** | Light (`#f0f2f5`) |
| **Accent Color** | Lime (`#d4fc79`) |
| **Rasio Kontras** | > 7:1 (memenuhi WCAG AAA) |

### 1.3 Alignment (Keselarasan)

- Semua elemen diselaraskan ke **grid tengah**
- Container dibatasi `max-width: 480px` untuk fokus mobile
- Tombol dan label menggunakan **consistent spacing** (`--spacing-md: 1.5rem`)

### 1.4 Proximity (Kedekatan)

| Grup Elemen | Lokasi |
|:---|:---|
| Dashboard Stats | Atas - Progress Ring, Streak, Done |
| Habit List | Tengah - Daftar habit dengan aksi |
| Aksi Habit | Kanan setiap card - Check, Edit, Delete |

### 1.5 Consistency (Konsistensi)

```css
/* CSS Variables untuk Konsistensi */
--border-radius-lg: 24px;
--border-radius-md: 16px;
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--font-heading: 'Space Grotesk';
--font-body: 'Outfit';
```

- Semua panel menggunakan **glassmorphism** yang sama
- Tombol menggunakan **gradient accent** yang konsisten
- Ikon dari **FontAwesome** dengan style `fa-solid`

### 1.6 Whitespace (Ruang Kosong)

- Padding yang cukup pada setiap komponen
- Margin antar section dengan `--spacing-lg: 2.5rem`
- Tidak ada clutter visual - design minimalis

---

## 2️⃣ Gaya Dialog (Dialog Styles)

### 2.1 Form Fill-in (Pengisian Formulir)

Digunakan pada modal **"New Habit"** untuk menambah habit baru.

**Screenshot - Modal Form:**

![Modal Form](./dokumentasi/doc_modal_form_1767879777504.png)

| Komponen | Jenis Input | Keterangan |
|:---|:---|:---|
| Habit Name | Text Input | Placeholder: "e.g. Read 30 mins" |
| Category | Radio Cards | 4 pilihan: Health, Learn, Create, Lainnya |
| Submit | Button | "Launch Habit" / "Update Habit" |

### 2.2 Direct Manipulation (Manipulasi Langsung)

| Aksi | Implementasi |
|:---|:---|
| **Toggle Complete** | Klik tombol check → habit langsung ter-check |
| **Edit Habit** | Klik ikon pensil → modal terbuka dengan data |
| **Delete Habit** | Double-click pada ikon trash |

### 2.3 Feedback Sistem

| Trigger | Response |
|:---|:---|
| Habit Completed | ✅ Card berubah warna hijau, Progress naik |
| Delete Click 1 | 🔔 Toast: "Click delete again to confirm" |
| Delete Click 2 | 🗑️ Toast: "Habit deleted!" + Item hilang |

**Screenshot - Toast Notification:**

![Toast Notification](./dokumentasi/doc_toast_notification_1767879887903.png)

---

## 3️⃣ Interaksi Pengguna (User Interaction)

### 3.1 Flow Diagram

```
[Buka Aplikasi] 
       ↓
   Ada Habit? ──No──→ [Tampil Empty State] ──→ [Klik + New]
       │                                              ↓
      Yes                                    [Modal Muncul]
       ↓                                              ↓
[Tampil Habit List] ←─────────────────── [Isi Form & Submit]
       │
       ↓
   [Aksi pada Habit]
    /     |     \
Check   Edit   Delete
   ↓      ↓       ↓
Update  Modal  Double-Click
Progress Edit   Confirm
```

### 3.2 User Flow Screenshots

**1. Empty State (Awal):**
![Empty State](./dokumentasi/doc_empty_state_1767879764441.png)

**2. Habit List (Dengan Data):**
![Habit List](./dokumentasi/doc_habit_list_1767879817064.png)

**3. Completed State (100% Progress):**
![Completed State](./dokumentasi/doc_completed_state_1767879836401.png)

---

## 4️⃣ Fungsionalitas CRUD

| Operasi | Implementasi | Trigger |
|:---|:---|:---|
| **Create** | `habits.push(newHabit)` | Submit form modal |
| **Read** | `JSON.parse(localStorage.getItem())` | Load halaman |
| **Update** | `habits[index].name = newName` | Submit form edit |
| **Delete** | `habits.filter(h => h.id !== id)` | Double-click trash |

### 4.1 Persistensi Data

```javascript
// Simpan ke localStorage
localStorage.setItem('orbit_habits', JSON.stringify(habits));

// Baca dari localStorage
let habits = JSON.parse(localStorage.getItem('orbit_habits')) || [];
```

---

## 5️⃣ Animasi & Transisi

| Elemen | Animasi | Durasi |
|:---|:---|:---|
| Logo Habiter | Rotasi lambat | 10s infinite |
| Habit Card | Slide in dari bawah | 0.4s ease-out |
| Modal | Fade + slide up | 0.3s |
| Toast | Slide up dari bawah | 0.3s |
| Progress Ring | Stroke-dashoffset | 0.35s |

---

## 6️⃣ Responsivitas

| Aspek | Implementasi |
|:---|:---|
| **Mobile-First** | Container max-width 480px |
| **Touch Friendly** | Tombol cukup besar (min 32px) |
| **Viewport** | Meta viewport responsive |

---

## 7️⃣ Aksesibilitas (Accessibility)

| Fitur | Status |
|:---|:---|
| Kontras Warna Tinggi | ✅ |
| Fokus States | ✅ Border accent pada input |
| Semantic HTML | ✅ `<header>`, `<main>`, `<section>` |
| Ikon dengan Label | ⚠️ Perlu aria-label |

---

## 📁 Struktur File

```
S:\Tracking Habit\
├── index.html           # Struktur HTML
├── style.css            # Styling & Animasi
├── script.js            # Logic CRUD & Interaksi
├── dokumentasi_imk.md   # File dokumentasi ini
└── dokumentasi/         # Folder asset
    ├── doc_empty_state_*.png
    ├── doc_modal_form_*.png
    ├── doc_habit_list_*.png
    ├── doc_completed_state_*.png
    ├── doc_toast_notification_*.png
    └── *.webp (video recordings)
```

---

## 🎬 Demo Recording (Video)

Video rekaman menunjukkan semua flow interaksi tersedia di folder `dokumentasi/`:

- `doc_screenshots_*.webp` - Recording dokumentasi flow
- `verify_crud_edit_*.webp` - Recording CRUD edit
- `final_delete_test_*.webp` - Recording delete test
- `verify_habit_app_*.webp` - Recording verifikasi app

---

## ✅ Checklist Verifikasi IMK

| Prinsip | Terpenuhi | Bukti |
|:---|:---:|:---|
| Visual Hierarchy | ✅ | Progress Ring besar di tengah |
| Contrast | ✅ | Dark bg + light text + lime accent |
| Alignment | ✅ | Grid-based layout |
| Proximity | ✅ | Grouped stats, grouped actions |
| Consistency | ✅ | CSS Variables |
| Whitespace | ✅ | Generous padding |
| Form Fill-in Dialog | ✅ | Modal Add/Edit |
| Direct Manipulation | ✅ | Click to toggle/edit/delete |
| Feedback | ✅ | Toast notifications |
| CRUD | ✅ | Create, Read, Update, Delete |

---

## 📷 Daftar Screenshot

| No | Nama File | Deskripsi |
|:---|:---|:---|
| 1 | `doc_empty_state_*.png` | Tampilan awal tanpa habit |
| 2 | `doc_modal_form_*.png` | Modal form tambah habit |
| 3 | `doc_habit_list_*.png` | List dengan 1 habit |
| 4 | `doc_completed_state_*.png` | Habit selesai (100%) |
| 5 | `doc_toast_notification_*.png` | Toast notifikasi |
| 6 | `final_habit_list_*.png` | List dengan multiple habits |

---

*Dokumentasi dibuat untuk keperluan verifikasi mata kuliah Interaksi Manusia dan Komputer (IMK)*
