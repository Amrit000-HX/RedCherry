<div align="center">

# 🏥 RedCherry Hospital Management System

### *Emergency Care Redefined — REDCHERRY_OS v4.0.0*

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.12-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

> A full-stack, production-grade **Hospital Management System** built with a brutalist-premium design language. RedCherry HMS brings together real-time emergency coordination, AI-powered diagnostics, patient management, pharmacy control, laboratory analytics, and administrative oversight under one unified digital platform.

</div>

---

## 📸 Preview

| Landing Page | Emergency Module | Admin Dashboard |
|---|---|---|
| ![Hero](./public/archive-hero.png) | ![Clinic](./public/archive-clinic.png) | ![Future](./public/archive-future.png) |

---

## ✨ Features

### 🚨 Core Clinical Modules
| Module | Route | Description |
|---|---|---|
| **Landing Page** | `/` | Full-screen hero with live hospital stats, department quick-access, and animated HMS showcase |
| **Emergency Response** | `/emergency` | Real-time trauma dispatch, ICU coordination, ambulance fleet management |
| **Patient Portal** | `/patient` | Unified EHR platform — view records, vitals, prescriptions, and visit history |
| **Doctor Dashboard** | `/doctor` | Physician schedule management, patient queue, consultation calendar |
| **Admin Dashboard** | `/admin` | Hospital-wide operational control, bed management, staff overview |
| **Laboratory** | `/laboratory` | Automated test processing, pathology imaging, and result distribution |
| **Pharmacy** | `/pharmacy` | Drug inventory control, prescription validation, automated stock alerts |
| **Appointments** | `/appointments` | Online booking, surgery scheduling, pre-op coordination |
| **Billing** | `/billing` | Insurance verification, automated claims, payment tracking |

### 🧩 Additional Modules
| Module | Route | Description |
|---|---|---|
| **Services** | `/services` | Full catalogue of all hospital services |
| **Notifications** | `/notifications` | System-wide alert and notification centre |
| **Search** | `/search` | Global search across patients, doctors, and departments |
| **Identity** | `/identity` | Identity verification and patient onboarding |
| **Collection** | `/collection` | Medical record and document collection hub |
| **Archive** | `/archive` | Historical records and past case archive |

---

## 🏗️ Project Architecture

```
RedCherry HMS/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── App.tsx                  # Root router & layout
│   │   ├── 📁 components/
│   │   │   ├── AnimatedStepper.tsx  # Multi-step animated form component
│   │   │   ├── CardSwap.tsx         # Auto-cycling card carousel
│   │   │   ├── DividerRibbon.tsx    # Scrolling marquee divider
│   │   │   ├── Footer.tsx           # Site-wide footer
│   │   │   ├── Nav.tsx              # Sticky navigation with StaggeredMenu
│   │   │   ├── Noise.tsx            # Global noise texture overlay
│   │   │   ├── StaggeredMenu.tsx    # Full-screen animated mobile menu
│   │   │   └── 📁 ui/              # 48 shadcn/ui primitives (Button, Dialog, etc.)
│   │   └── 📁 pages/
│   │       ├── LandingPage.tsx
│   │       ├── AdminDashboard.tsx
│   │       ├── Appointments.tsx
│   │       ├── Archive.tsx
│   │       ├── Billing.tsx
│   │       ├── Collection.tsx
│   │       ├── DoctorDashboard.tsx
│   │       ├── Emergency.tsx
│   │       ├── Identity.tsx
│   │       ├── Laboratory.tsx
│   │       ├── Notifications.tsx
│   │       ├── PatientPortal.tsx
│   │       ├── Pharmacy.tsx
│   │       ├── Search.tsx
│   │       └── Services.tsx
│   ├── 📁 styles/
│   │   ├── fonts.css               # Custom font imports
│   │   ├── index.css               # Base styles
│   │   ├── tailwind.css            # Tailwind directives
│   │   └── theme.css               # Design tokens & CSS variables
│   └── main.tsx                    # React entry point
├── 📁 server/                      # Backend API (Node.js + Express)
│   ├── server.js                   # Express app, routes, MongoDB connection
│   ├── 📁 models/
│   │   └── Admin.js                # Mongoose Admin schema
│   └── package.json                # Server dependencies
├── 📁 public/                      # Static assets & preview images
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite + Tailwind + React config
├── package.json                    # Frontend dependencies
└── .gitignore
```

---

## 🎨 Design System

RedCherry HMS uses a **brutalist-premium** design language with:

- **Color Palette:**
  - `#1B0E0D` — Deep Espresso (Primary Dark / Background)
  - `#C72A09` — RedCherry Red (Brand / Accent / Danger)
  - `#31EF07` — Neon Lime (Status / Active Indicators)
  - `#E3E2DE` — Warm Off-White (Primary Text on Dark)

- **Typography:**
  - `font-clash` — Clash Display (Headers, UI Labels)
  - `font-mono` — Monospace (Codes, Tags, Status badges)

- **Key UI Patterns:**
  - Noise texture overlay for tactile depth
  - Grayscale + high-contrast photography with color-on-hover
  - Brutalist border grids and thick 2px borders
  - Animated card swap carousels
  - Scrolling marquee divider ribbons
  - Motion-powered scroll animations via Framer Motion

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.3.1 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Vite** | 6.3.5 | Build tool & dev server |
| **TailwindCSS** | 4.1.12 | Utility-first styling |
| **React Router** | 7.13.0 | Client-side routing |
| **Framer Motion** | 12.x | Animations & transitions |
| **GSAP** | 3.x | Advanced scroll animations |
| **shadcn/ui** | — | Accessible UI primitives (Radix UI based) |
| **Recharts** | 2.x | Data visualization / charts |
| **Lucide React** | 0.487 | Icon library |
| **React Hook Form** | 7.x | Form management |
| **Sonner** | 2.x | Toast notifications |
| **React DnD** | 16.x | Drag-and-drop functionality |
| **date-fns** | 3.x | Date utilities |
| **MUI (Material UI)** | 7.x | Supplementary components |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | — | Runtime environment |
| **Express** | 4.x | Web framework & API routing |
| **MongoDB** | — | Database |
| **Mongoose** | 8.x | ODM for MongoDB |
| **dotenv** | 16.x | Environment variable management |
| **CORS** | 2.x | Cross-origin resource sharing |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** v18+ — [Download](https://nodejs.org/)
- **npm** v9+ (comes with Node.js)
- **MongoDB** — [Download](https://www.mongodb.com/try/download/community) (local) or use [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud)

---

### 1. Clone the Repository

```bash
git clone https://github.com/Amrit000-HX/RedCherry.git
cd RedCherry
```

---

### 2. Frontend Setup

Install frontend dependencies from the **root** directory:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

To build for production:

```bash
npm run build
```

---

### 3. Backend Setup

Navigate into the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/redcherry
```

> 💡 Replace `MONGO_URI` with your **MongoDB Atlas** connection string if using cloud hosting.

Start the backend server:

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The API will run at **http://localhost:5000**

---

### 4. Seed the Admin Database

After the server is running, visit the following URL in your browser to seed the initial admin accounts:

```
http://localhost:5000/api/admin/seed
```

This will create:

| Admin ID | Passcode | Role |
|---|---|---|
| `ADMIN-001` | `system2026` | admin |
| `ADMIN-MASTER` | `cherry_admin!` | superadmin |

---

## 🔌 API Endpoints

### Admin Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/admin/login` | Authenticate an admin user |
| `GET` | `/api/admin/seed` | Seed initial admin records (dev only) |

#### `POST /api/admin/login` — Request Body
```json
{
  "adminId": "ADMIN-001",
  "passcode": "system2026"
}
```

#### Successful Response
```json
{
  "success": true,
  "message": "Authentication successful",
  "admin": {
    "id": "ADMIN-001",
    "role": "admin"
  }
}
```

---

## 📂 Key Routes

| Path | Page | Access Level |
|---|---|---|
| `/` | Landing Page | Public |
| `/services` | Services Catalogue | Public |
| `/patient` | Patient Portal | Patient |
| `/doctor` | Doctor Dashboard | Doctor |
| `/admin` | Admin Dashboard | Admin |
| `/emergency` | Emergency Response | Staff |
| `/laboratory` | Laboratory Module | Staff |
| `/pharmacy` | Pharmacy Module | Staff |
| `/appointments` | Appointment Booking | Public/Patient |
| `/billing` | Billing & Insurance | Patient/Admin |
| `/notifications` | Notifications | Authenticated |
| `/search` | Global Search | Authenticated |
| `/identity` | Identity Verification | Authenticated |
| `/collection` | Record Collection | Authenticated |
| `/archive` | Historical Archive | Authenticated |

---

## 📦 Scripts Reference

### Frontend (Root directory)

```bash
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run build    # Build for production → /dist
```

### Backend (`/server` directory)

```bash
npm start        # Run with Node.js
npm run dev      # Run with --watch (auto-restart on changes)
```

---

## 🗂️ Environment Variables

### Server (`server/.env`)

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Port for Express server |
| `MONGO_URI` | `mongodb://localhost:27017/redcherry` | MongoDB connection string |

> ⚠️ **Never commit `.env` files.** They are already added to `.gitignore`.

---

## 🧱 shadcn/ui Components Used

This project includes **48 shadcn/ui** components built on Radix UI primitives:

`Accordion` · `AlertDialog` · `Alert` · `AspectRatio` · `Avatar` · `Badge` · `Breadcrumb` · `Button` · `Calendar` · `Card` · `Carousel` · `Chart` · `Checkbox` · `Collapsible` · `Command` · `ContextMenu` · `Dialog` · `Drawer` · `DropdownMenu` · `Form` · `HoverCard` · `InputOTP` · `Input` · `Label` · `Menubar` · `NavigationMenu` · `Pagination` · `Popover` · `Progress` · `RadioGroup` · `Resizable` · `ScrollArea` · `Select` · `Separator` · `Sheet` · `Sidebar` · `Skeleton` · `Slider` · `Sonner` · `Switch` · `Table` · `Tabs` · `Textarea` · `ToggleGroup` · `Toggle` · `Tooltip`

---

## 📜 Attributions

- UI components from **[shadcn/ui](https://ui.shadcn.com/)** — [MIT License](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- Photography from **[Unsplash](https://unsplash.com)** — [Unsplash License](https://unsplash.com/license)
- Originally scaffolded with **[Figma Make](https://www.figma.com/make/)**

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the **MIT License**.

---

<div align="center">

Built with ❤️ by **[Amrit000-HX](https://github.com/Amrit000-HX)**

*RedCherry HMS — Emergency Care Redefined*

</div>