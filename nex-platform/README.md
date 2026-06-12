# NEX: Network Exchange Prototype

This directory contains the conceptual foundation and the functional prototype for the NEX Super App.

## Directory Structure
- `docs/`: Product vision, architecture, design system, and business strategy.
- `nex-app/`: High-fidelity Next.js functional prototype.

## How to Run the Prototype

To run the NEX app locally, follow these steps:

1. **Navigate to the app directory:**
   ```bash
   cd nex-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the app:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.
   *Note: The app is designed mobile-first. For the best experience, use your browser's Developer Tools (F12) to switch to a mobile viewport (e.g., iPhone 12/13/14).*

## Key Features in Prototype
- **Home**: Intelligent dashboard with AI insights and active exchange status.
- **Chats**: Telegram-style messaging UI.
- **Exchange**: A unified feed of all value transfers (payments, service bookings).
- **Wallet**: Modern fintech experience with virtual cards and transaction history.
- **Services**: Marketplace for mini-applications (Taxi, Food, etc.).
- **Profile**: Digital identity management.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
