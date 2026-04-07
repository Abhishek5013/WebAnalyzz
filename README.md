# Capacity - Helpdesk & Ticketing System

Capacity is a modern, pixel-perfect React JS web application for managing support tickets and helpdesk interactions, inspired by professional Dribbble concepts. It features a responsive layout, live chat dashboard, agent capacity overview, and a dynamic ticketing system—all styled with Tailwind CSS v4.

## Features

- **Pixel-Perfect UI:** Built accurately using Tailwind CSS to match the original design layout, shadows, and typography.
- **Component-Based Architecture:** Modular structure dividing UI into reusable pieces (StatusBadges, Avatar, ToggleSwitch).
- **Zustand State Management:** Lightweight and fast global state handling for modules, tickets, and modals.
- **Three-Panel Ticketing Layout:** Includes a rich composer, detailed conversation threading, and dynamic knowledge-base slide-in panel.
- **Live Chat Dashboard:** Detailed agent capacity cards and visitor engagement listings.
- **Capacity Overview:** Intuitive visualization of agent workloads and priority queues.
- **Mock Data Engine:** Integrated mock data generation for tickets, agents, and visitors.
- **Backend API Server Setup:** Includes a `better-sqlite3` Express backend server structure to facilitate future data storage needs.

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4
- React Router v7
- Zustand
- Lucide React (Icons)
- Axios & Date-fns

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation & Setup

1. **Install Frontend Dependencies:**
   From the root folder, run:
   ```bash
   npm install
   ```

2. **Install Backend Dependencies:**
   Navigate into the `server` folder, then run:
   ```bash
   cd server
   npm install
   ```

### Running the Application

This project is configured to run the backend and frontend simultaneously. The frontend relies on a Vite proxy to communicate with the backend.

1. **Start the Backend Server (Port 3001)**
   ```bash
   cd server
   npm run start
   # API available at http://localhost:3001/api/tickets!
   ```

2. **Start the Frontend Development Server (Port 5173/5174)**
   In a new terminal window at the project root:
   ```bash
   npm run dev
   ```

3. **View in Browser:**
   Open the URL provided by Vite (e.g., `http://localhost:5173`) in your browser. 
   > Note: The login screen accepts any dummy text to pass you into the functional dashboard.

## Expanding

The local backend currently uses an embedded `helpdesk.db` SQLite database seeded with default tickets. The UI state is intentionally powered through `ticketStore.ts` using mock records to preserve visual integrity.

To implement the fully dynamic API endpoints across the whole UI:
1. Swap `MOCK_TICKETS` in `src/store/ticketStore.ts` to `await ticketService.getAll()` using the `src/services/api.ts` module.
2. Update the components dynamically using real returned responses seamlessly.

## Design Credits
Modeled conceptually after the exceptional shot "Ticketing Capacity Helpdesk" by Danny Amacher on Dribbble.
