# Worlds Apart — Official Civilization SMP Portal

An immersive, cinematic 3D web application for the **Worlds Apart** Minecraft Civilization SMP. Features 3D Three.js portal animations, interactive Minecraft TNT & End Crystal particles, responsive 25-step citizenship dossiers, real-time Discord staff webhook alerts, and an automated 5-stage Gmail notification lifecycle.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and add your credentials:
```bash
cp .env.example .env.local
```

```env
ADMIN_SECRET=WAadmin@2026
NEXT_PUBLIC_DISCORD_INVITE_URL=https://discord.gg/MKTYwmcWXE

# Discord Webhook Notification (Posts to staff channel)
DISCORD_WEBHOOK_URL=your_discord_webhook_url

# Gmail SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_digit_app_password
SMTP_FROM="Worlds Apart Staff" <your_email@gmail.com>
```

### 3. Run Development Server
```bash
npm run dev -p 3005
```
Open [http://localhost:3005](http://localhost:3005) in your browser.

---

## 🏛️ Staff Admin Command Portal
Visit **`/admin`** on the server and enter your administrative security key (`WAadmin@2026` by default) to review dossiers, schedule interviews, assign civilizations, and dispatch official email decisions.

---

## 🛠️ Tech Stack
* **Framework**: Next.js (App Router, React 19)
* **3D Graphics**: Three.js (WebGL, procedural voxel worlds & Minecraft particles)
* **Styling**: Tailwind CSS, Lucide Icons, Canvas Confetti
* **Email System**: Nodemailer with Google SMTP SSL
* **Integration**: Discord Webhooks API
