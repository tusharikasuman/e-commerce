# Aetheris Prime — 3D E-commerce Storefront

A modern, high-end e-commerce web application featuring an interactive 3D product viewer. Aetheris Prime is designed with a premium "digital-luxury" aesthetic, utilizing glassmorphism, responsive grids, and procedural 3D models to deliver an immersive shopping experience.

## ✨ Features

- **Interactive 3D Product Viewer**: Explore products in full 3D with zoom, pan, and rotate controls built on top of Three.js and React Three Fiber.
- **Premium UI/UX**: A dark-themed, glassmorphic design system using Tailwind CSS and custom CSS properties for high visual fidelity.
- **Fluid Animations**: Smooth page transitions and micro-interactions powered by Framer Motion.
- **Global Cart State**: Persistent shopping cart functionality managed by Zustand, complete with a slide-out cart drawer.
- **Responsive Layouts**: Fully responsive grid systems optimized for mobile, tablet, and desktop viewports.
- **High Performance**: Procedurally generated 3D models ensuring zero loading latency and maximum frame rates.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **3D Rendering**: [Three.js](https://threejs.org/)
- **React 3D Integration**: [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/) & [@react-three/drei](https://github.com/pmndrs/drei)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Routing**: [React Router](https://reactrouter.com/)

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd e-commerce
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **View the application**:
   Open your browser and navigate to `http://localhost:5173`.

## 📁 Project Structure

- `/src/components` - Reusable UI components (Navbar, Footer, ProductCards, 3D Viewer).
- `/src/pages` - Main route views (Home, Shop, ProductDetail).
- `/src/data` - Product catalog and mock data.
- `/src/store` - Zustand global state definitions.
- `index.css` - Global design tokens, custom utility classes, and glassmorphism styling.

## 🎨 Design System

The application utilizes a custom design system defined in `index.css`, featuring:
- **Typography**: Inter (Display/Headlines), Manrope (Body), Space Grotesk (Labels).
- **Color Palette**: A deep surface palette (`#131315`) accented by Neon Blue (`#4d8eff`), Teal (`#44e2cd`), and Purple (`#a956f8`).
- **Glassmorphism**: Built-in `.glass` and `.glass-nav` utility classes for premium backdrop filters.

## 📄 License

This project is open-source and available under the MIT License.
