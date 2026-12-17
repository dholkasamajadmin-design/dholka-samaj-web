# Dholka Ajvaliya Kachhiya Patel Mitra Mandal, Ahmedabad
### ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ, અમદાવાદ
#### ॥ શ્રી કાશીવિશ્વનાથ મહાદેવ ॥ • સ્થાપના વર્ષ : ૨૦૧૨

A modern, mobile-first, and responsive community (Samaj) web portal built with **React 19**, **Tailwind CSS**, and **Role-Based OTP Authentication**.

---

## 🌟 Key Updates & New Features

### 1. 🔱 Official Emblem & Temple Red & Gold Theme
- Integrated official circular logo: **"॥ શ્રી કાશીવિશ્વનાથ મહાદેવ ॥"** and **"સ્થાપના વર્ષ : ૨૦૧૨"**.
- Design System: Royal Crimson / Temple Red (`#8B0000`, `#991B1B`), Imperial Gold (`#D4AF37`), Ivory/Cream background, and Trishul 🔱 icon motifs.
- Displayed prominently in Header, Hero Banner, Footer, and Modals.

---

### 2. 🌐 Language Selection (English / ગુજરાતી)
- **First-Login Prompt**: When a user logs in for the first time, an interactive modal automatically asks for their preferred language (`English` or `ગુજરાતી`).
- **Settings Toggle**: The user can switch languages at any time from the top bar settings modal.
- State persists in `localStorage` so the entire website displays in their chosen language.

---

### 3. 🔐 Mobile Number + OTP Login System
- Anyone can click **"Login with OTP"** in the header or in the Vasti Patrak banner.
- Step 1: Enter 10-digit registered mobile number.
- Step 2: System generates and delivers a simulated SMS OTP (e.g. `4826`) with instant on-screen notification.
- Step 3: Verify OTP.

---

### 4. 👑 12 Committee Members vs Regular Members Rights
- **Self-Service for Regular Samaj Members**:
  - Regular logged-in members see their family card highlighted with a **"⭐ My Family"** badge.
  - They can click **"Edit My Family Details (મારો ડેટા બદલો)"** to update their own address, members count, blood group, profession, and phone number.
  - They **cannot** edit other families' data.
  - Regular members cannot access the Committee Panel.
- **12 Authorized Committee Members (Admin Rights)**:
  - Phone numbers are recognized automatically upon OTP login:
    1. **Kalpeshbhai J. Patel (Pramukh)** — `98250 12345`
    2. **Rakeshbhai B. Patel (Mantri)** — `98791 23456`
    3. **Hardikbhai B. Patel (Khajanchi)** — `94280 98765`
    4. **Maheshbhai C. Patel (Up-Pramukh)** — `98240 55443`
    5. **Dr. Jigneshbhai A. Patel (Sah-Mantri)** — `98980 44332`
    6. **Bharatbhai S. Patel** — `97230 66778`
    7. **Pareshbhai K. Patel** — `94265 11223`
    8. **Shaileshbhai N. Patel** — `98254 33211`
    9. **Chetanbhai R. Patel** — `99099 33221`
    10. **Nitinbhai M. Patel** — `98795 88990`
    11. **Chirag K. Patel** — `99740 88776`
    12. **Advocate Hasmukhbhai V. Patel** — `98251 66554`
  - *(Strictly excludes Piyush bhai Kanaiyalal Patel and Dilipbhai Shankarlal Patel)*
  - Committee members have full rights to:
    - Access the **Committee Panel** (`/committee-panel`).
    - **Approve, Edit, and Delete ALL members' records**.
    - Upload and publish events/gallery photos.
    - View donation audit ledgers.

---

### 5. 🏛️ Renamed: Committee Panel (`/committee-panel`)
- Renamed from Admin Panel to **"Committee Panel (કારોબારી પેનલ)"**.
- If a non-committee member visits `/committee-panel`, access is restricted and they are guided back to Vasti Patrak.

---

## 🚀 Running the Project Locally

```bash
cd "C:\Users\aadit\.gemini\antigravity-ide\scratch\dholka-samaj-web"
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser.
