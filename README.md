# Enhance Super Admin Dashboard UI

This project is a super admin dashboard built with React, TypeScript, and Vite. It provides a user-friendly interface to manage users, credits, and view analytics.

## Features

*   **Dashboard:** A comprehensive overview of the system.
*   **User Management:** View and manage users, including their details.
*   **Credits Management:** Manage user credits.
*   **Analytics:** Visualize data with charts and metrics.
*   **Reports:** Generate and view reports.
*   **Security:** Manage security settings.
*   **Settings:** Configure application settings.

## Tech Stack

*   **Framework:** [React](https://reactjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **UI Components:** [Radix UI](https://www.radix-ui.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Charting:** [Recharts](https://recharts.org/)
*   **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18 or higher)
*   [pnpm](https://pnpm.io/)

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username_/your_project_name.git
    ```
2.  Install NPM packages
    ```sh
    pnpm install
    ```

### Running the Application

To run the application in development mode, use the following command:

```sh
pnpm dev
```

This will start the development server at `http://localhost:5173`.

### Building for Production

To create a production build, use the following command:

```sh
pnpm build
```

This will create a `dist` folder with the production-ready files.

## Folder Structure

The project has the following folder structure:

```
.
├── src
│   ├── components
│   │   ├── pages
│   │   └── ui
│   └── styles
├── public
├── package.json
└── vite.config.ts
```

*   **`src/components`**: Contains all the React components.
    *   **`src/components/pages`**: Contains the main pages of the application.
    *   **`src/components/ui`**: Contains the reusable UI components.
*   **`src/styles`**: Contains the global CSS styles.
*   **`public`**: Contains the static assets.
*   **`package.json`**: Contains the project metadata and dependencies.
*   **`vite.config.ts`**: Contains the Vite configuration.