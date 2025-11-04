# Campus Rental Finder 🏠

> 👻 **Built by Fredrick "Freddy" Mbithi (Ghost)**  
> 🚀 A modern **full-stack** student housing platform for Kenyan universities

[![GitHub](https://img.shields.io/badge/GitHub-FredrickMbithi-181717?style=for-the-badge&logo=github)](https://github.com/FredrickMbithi)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

A comprehensive student housing platform that helps students find affordable and convenient rental properties near their campus. Built with React, TypeScript, Django REST Framework, and modern web technologies.

## 👨‍💻 Author

**Fredrick "Freddy" Mbithi**

- GitHub: [@FredrickMbithi](https://github.com/FredrickMbithi)
- Project: [campus-rental-finder](https://github.com/FredrickMbithi/campus-rental-finder)
- Made with ❤️ in Kenya 🇰🇪

## 🎯 Features

### Frontend

- 🔍 Advanced search and filtering
- 🏘️ Multiple property types (Bedsitter, Shared Room, Single Room, 2 Bedroom)
- 📍 Location-based search with distance filtering
- 💰 Price range filtering
- ✨ Amenities filtering
- ⭐ Review and rating system
- ❤️ Favorites/bookmarks
- 📱 Responsive design for mobile and desktop
- 🎨 Modern UI with Tailwind CSS and shadcn/ui
- 🌙 Dark/Light theme toggle

### Backend

- 🔐 JWT Authentication
- 👥 User roles (Tenant & Landlord)
- 🏘️ Property management CRUD
- ⭐ Review system (1-5 stars)
- 📊 Average rating calculation
- ❤️ Favorites system
- 🔍 Advanced filtering & search
- 📸 Image upload support
- 🛡️ Role-based permissions

## Property Types

The platform supports the following standardized room types:

| Type            | Icon | Description                                     |
| --------------- | ---- | ----------------------------------------------- |
| **Bedsitter**   | 🛏️   | Self-contained studio unit with basic amenities |
| **Shared Room** | 👥   | Shared accommodation for multiple students      |
| **Single Room** | 🚪   | Private single room with shared facilities      |
| **2 Bedroom**   | 🏠   | Two-bedroom apartment or unit                   |
| **Other**       | ❓   | Other property types                            |

> **Note:** Legacy property types like "Studio" are automatically mapped to "Bedsitter" and "Apartment" to "2 Bedroom" for consistency.

## 🚀 Getting Started

### Prerequisites

- **Node.js & npm** - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **Python 3.8+** - [install Python](https://www.python.org/downloads/)
- **Git** - [install Git](https://git-scm.com/downloads)

---

## 📦 Installation

### Option 1: Quick Start (Automated)

#### Frontend

```sh
# Clone the repository
git clone https://github.com/FredrickMbithi/campus-rental-finder.git
cd campus-rental-finder

# Install dependencies and start
npm install
npm run dev
```

Frontend runs at: **http://localhost:8081**

#### Backend

```sh
# Navigate to backend
cd backend

# Run automated setup
./setup.sh

# Start the server
source venv/bin/activate
python manage.py runserver
```

Backend API runs at: **http://127.0.0.1:8000**

---

### Option 2: Manual Setup

#### Frontend Setup

```sh
# 1. Clone and navigate
git clone https://github.com/FredrickMbithi/campus-rental-finder.git
cd campus-rental-finder

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Start development server
npm run dev
```

#### Backend Setup

```sh
# 1. Navigate to backend
cd backend

# 2. Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file
cp .env.example .env

# 5. Run migrations
python manage.py makemigrations
python manage.py migrate

# 6. Create superuser
python manage.py createsuperuser

# 7. (Optional) Populate sample data
python manage.py shell < populate_data.py

# 8. Start server
python manage.py runserver
```

---

## 🧪 Testing the Full Stack

### 1. Start Backend

```sh
cd backend
source venv/bin/activate
python manage.py runserver
```

### 2. Start Frontend

```sh
# In a new terminal
npm run dev
```

### 3. Access the Application

- **Frontend**: http://localhost:8081
- **Backend API**: http://127.0.0.1:8000/api/
- **Admin Panel**: http://127.0.0.1:8000/admin/

### 4. Test Accounts (if sample data loaded)

**Landlords:**

- Username: `james_kamau` | Password: `landlord123`
- Username: `grace_wanjiru` | Password: `landlord123`

**Tenants:**

- Username: `david_otieno` | Password: `tenant123`
- Username: `mary_akinyi` | Password: `tenant123`

The application will be available at `http://localhost:8080`

### Available Scripts

```sh
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint (if configured)
```

## Tech Stack

This project is built with:

- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn/ui** - High-quality component library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon set

## Project Structure

```
src/
├── assets/           # Images and static assets
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   ├── PropertyCard.tsx
│   ├── SearchFilters.tsx
│   └── ...
├── constants/        # App constants and configurations
│   └── roomTypes.ts # Room type definitions and utilities
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── pages/           # Page components
│   ├── Index.tsx
│   ├── Login.tsx
│   └── ...
└── main.tsx         # App entry point
```

## Room Type System

The application uses a normalized room type system defined in `src/constants/roomTypes.ts`:

- **Enum-based types** for consistency
- **Metadata** including labels, colors, and icons
- **Normalization function** to map various input strings to canonical types
- **Type-safe** with TypeScript

### Usage Example

```typescript
import { normalizeRoomType, getRoomTypeMeta } from "@/constants/roomTypes";

// Normalize user input
const roomType = normalizeRoomType("studio"); // Returns: RoomType.Bedsitter

// Get metadata
const meta = getRoomTypeMeta(roomType);
console.log(meta.label); // "Bedsitter"
console.log(meta.icon); // "🛏️"
```

## Testing

Tests are located in `src/constants/roomTypes.test.ts`. To run tests:

```sh
npm test              # Run tests (requires vitest setup)
npm run test:ui       # Run tests with UI (requires vitest setup)
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

### 👻 Built with ❤️ by Freddy (Ghost) Mbithi

**Campus Rental Finder** - Making student housing search effortless

[![GitHub](https://img.shields.io/badge/Follow-FredrickMbithi-181717?style=social&logo=github)](https://github.com/FredrickMbithi)
[![Stars](https://img.shields.io/github/stars/FredrickMbithi/campus-rental-finder?style=social)](https://github.com/FredrickMbithi/campus-rental-finder/stargazers)

_Coded in Kenya 🇰🇪 | Powered by React & Django | Deployed with passion 🚀_

[⭐ Star this repo](https://github.com/FredrickMbithi/campus-rental-finder) • [🐛 Report Bug](https://github.com/FredrickMbithi/campus-rental-finder/issues) • [💡 Request Feature](https://github.com/FredrickMbithi/campus-rental-finder/issues)

</div>
