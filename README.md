# Jarurat Care - Patient Records Dashboard

A high-fidelity, functional, and responsive patient records dashboard built with modern web technologies. This premium application is designed for healthcare professionals to manage patient information efficiently with a focus on smooth interactions, elegant design, and trustworthy user experience.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8)
![Vite](https://img.shields.io/badge/Vite-7.x-646cff)

## ✨ Features

### Core Functionality
- **Patient Management**: View, search, and manage comprehensive patient records
- **Real-time Search**: Instant search across patient names, emails, contacts, physicians, and diagnoses
- **Patient Details Modal**: View complete patient information in a beautifully animated modal
- **Add New Patients**: Form-based patient creation with validation
- **Responsive Design**: Fully responsive from mobile to desktop with adaptive layouts

### UI/UX Highlights
- **Premium Design**: Modern, clean interface with subtle animations and transitions
- **Glassmorphism Icons**: Apple iOS-style glass effect on interactive elements
- **Smooth Animations**: Framer Motion powered page transitions and component animations
- **Stagger Animations**: Patient cards animate in with cascading effect
- **Interactive Cards**: Hover effects with scale and shadow transitions
- **Mobile-First**: Responsive hamburger menu with slide-in animation

## 🎨 Design System

### Color Palette
- **Primary**: Deep navy blue (`#1e3a8a` - Tailwind blue-900)
- **Secondary**: Calm teal (`#14b8a6` - Tailwind teal-500)
- **Accent**: Warm amber (`#f59e0b` - Tailwind amber-500)
- **Background**: Soft gray (`#f9fafb` - Tailwind gray-50)
- **Text**: Dark charcoal and medium gray

### Typography
- **Font Family**: Inter & Poppins (Google Fonts)
- **Headings**: Semi-bold, clear hierarchy
- **Body**: Readable with relaxed line-height

### Component Design
- **Buttons**: Subtle hover with lift effect and shadow transitions
- **Cards**: Rounded corners, soft shadows, white background
- **Inputs**: Clean design with focus ring and no harsh borders
- **Icons**: Glassmorphism containers with backdrop blur

## 🛠️ Tech Stack

- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS with custom configuration
- **Routing**: React Router DOM v6+
- **HTTP Client**: Axios
- **State Management**: React Context API with hooks
- **Animation**: Framer Motion
- **Icons**: React-Feather

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm

### Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd e:\Jarurat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── api/
│   └── patientService.js          # API service with mock data fetching
├── assets/                         # Static assets
├── components/
│   ├── common/
│   │   ├── Button.jsx             # Reusable button component
│   │   ├── Card.jsx               # Card container component
│   │   ├── GlassIcon.jsx          # Glassmorphism icon wrapper
│   │   ├── Input.jsx              # Form input component
│   │   ├── Modal.jsx              # Animated modal component
│   │   └── Spinner.jsx            # Loading spinner
│   ├── layout/
│   │   ├── Header.jsx             # Top header with branding
│   │   └── Navbar.jsx             # Responsive navigation
│   └── patient/
│       ├── AddPatientForm.jsx     # New patient form
│       ├── PatientCard.jsx        # Patient summary card
│       ├── PatientDetails.jsx     # Detailed patient info
│       ├── PatientList.jsx        # Patient grid with animations
│       └── SearchBar.jsx          # Search functionality
├── contexts/
│   └── PatientContext.jsx         # Global patient state management
├── hooks/
│   └── usePatientContext.js       # Custom context hook
├── pages/
│   ├── AboutPage.jsx              # About page
│   ├── HomePage.jsx               # Landing page
│   └── PatientsPage.jsx           # Main dashboard
├── App.jsx                        # Main app with routing
├── index.css                      # Global styles & Tailwind
└── main.jsx                       # React entry point

public/
└── mock-patients.json             # Mock patient data
```

## 🎯 Key Components

### State Management (PatientContext)
- **allPatients**: Original patient array from API
- **filteredPatients**: Computed filtered list based on search
- **loading**: Loading state for async operations
- **error**: Error state for API failures
- **searchQuery**: Current search input
- **selectedPatient**: Patient selected for detail view
- **isModalOpen**: Modal visibility state

### API Service
- Simulates 1000ms network latency for realistic loading states
- Provides CRUD operations (fetch, add, update, delete)
- Returns promises with proper error handling

## 🎭 Animations

### Page Transitions
- Cross-fade effect using AnimatePresence
- Smooth opacity transitions between routes

### List Animations
- Stagger children animation on patient cards
- Cascading entrance effect

### Hover Effects
- Scale and lift on interactive elements
- Shadow expansion on hover
- Button press effect with whileTap

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column, hamburger menu)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: 1024px - 1280px (3 columns)
- **Large Desktop**: > 1280px (4 columns)

### Mobile Features
- Collapsible hamburger navigation
- Stacked layout for forms and cards
- Touch-optimized interactive elements

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔐 Mock Data

The application uses a mock JSON file (`/public/mock-patients.json`) with 12 sample patients. Each patient record includes:
- ID, Name, Age
- Contact information (email, phone, address)
- Joined date
- Primary physician
- Recent diagnosis

## 🎨 Customization

### Colors
Modify `tailwind.config.js` to change the color scheme:
```js
theme: {
  extend: {
    colors: {
      primary: { ... },
      secondary: { ... },
      accent: { ... }
    }
  }
}
```

### Fonts
Change fonts in `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@...');
```

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs.

## 📄 License

This project is open source and available for educational and commercial use.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern healthcare dashboards and Apple's design language
- **Icons**: React-Feather icon library
- **Animations**: Framer Motion library
- **Build Tool**: Vite for lightning-fast development

---

**Built with ❤️ for Jarurat Care**

For questions or support, contact: support@jaruratcare.com


## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
