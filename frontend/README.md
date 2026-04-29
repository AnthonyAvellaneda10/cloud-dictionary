# Cloud Dictionary - Frontend

This is the frontend application for the **Cloud Dictionary** project. It provides a modern, fast, and responsive user interface for searching and exploring cloud service definitions across AWS, GCP, and Azure.

## 🚀 Tech Stack

- **React 18** (with React Hooks)
- **TypeScript** for robust, type-safe code
- **Vite** as the fast build tool and development server
- **Tailwind CSS** for utility-first, maintainable styling
- **Motion (Framer Motion)** for smooth, fluid UI animations
- **React Router** for client-side navigation
- **Lucide React** for clean and beautiful icons

## ✨ Features

- **Smart Search**: Instantly search for any cloud service, acronym, or concept.
- **Dynamic Presentation**: Displays rich cards with tags, provider badges, and readable definitions.
- **Search History**: View past searches, complete with cursor-based pagination and global usage statistics.
- **Dark/Light Mode**: Full theme support respecting your system preferences.
- **Responsive Design**: Mobile-first architecture ensuring the app looks and works perfectly on any device.

## 🛠️ Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)

## 📦 Getting Started

1. **Install Dependencies**
   Navigate to the `frontend` directory and install the required packages:
   ```bash
   npm install
   ```

2. **Environment Configuration**
   You need to point the frontend to your deployed backend API.
   Copy the example environment file to create your local `.env`:
   ```bash
   cp .env.example .env
   ```
   Open the new `.env` file and replace the placeholder `VITE_API_URL` with your actual AWS API Gateway endpoint.

3. **Run the Development Server**
   Start the Vite development server with Hot Module Replacement (HMR):
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Build for Production**
   To create an optimized, production-ready build:
   ```bash
   npm run build
   ```
   The compiled static files will be generated inside the `dist` directory.

## 📁 Folder Structure

- `src/app/pages/`: Main page components (`SearchPage`, `HistoryPage`).
- `src/app/components/`: Reusable UI elements (`ResultCard`, `HistoryList`, `ProviderBadge`, etc.).
- `src/services/`: API integration and communication logic (`api.ts`).
- `src/types/`: Centralized TypeScript interfaces and data models.
- `src/utils/`: General utility functions and helpers.