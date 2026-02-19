# Canvas Creative Agency

A modern, high-performance digital marketing agency website built with **React 18**, **TypeScript**, and **Vite**. This project features a premium design with smooth animations and responsive layouts.

## 🚀 Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) + `tailwindcss-animate`
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** [Google Fonts](https://fonts.google.com/) (Playfair Display, Inter)

## 📦 Prerequisites

Before you begin, ensure you have **Node.js** (v18 or higher) installed on your machine.

## 🛠️ Installation & Setup

1.  **Navigate to the application directory:**
    ```bash
    cd app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for deployment.

## 📂 Project Structure

```
/
├── app/                  # Main application source code
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── sections/     # Page sections (Hero, About, etc.)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities
│   │   └── assets/       # Static assets
│   └── public/           # Public assets
├── tech-spec.md          # Detailed technical specification
└── README.md             # Project documentation
```

## ✨ Key Features

- **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop.
- **Smooth Animations:** Scroll-triggered reveals, hover effects, and parallax elements.
- **Component-Based Architecture:** Modular and reusable components.
- **Performance:** lazy loading, optimized assets, and best practices.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
