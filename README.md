# My Monorepo

A modern monorepo containing a landing page app and a dashboard app, built with Next.js and shared UI components.

## 🏗️ Project Structure

```
my-monorepo/
├── apps/
│   ├── dashboard/          # Admin dashboard application
│   │   ├── pages/         # Next.js pages
│   │   ├── styles/        # CSS styles
│   │   └── package.json   # Dashboard dependencies
│   └── landing/           # Landing page application
│       ├── pages/         # Next.js pages
│       ├── styles/        # CSS styles
│       └── package.json   # Landing dependencies
├── packages/
│   └── ui/                # Shared UI components
│       ├── src/           # Component source code
│       └── package.json   # UI package dependencies
├── package.json           # Root package.json with workspaces
└── turbo.json            # Turborepo configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd my-monorepo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development servers**

   **Landing App:**
   ```bash
   npm run dev --workspace=landing
   # or
   cd apps/landing && npm run dev
   ```

   **Dashboard App:**
   ```bash
   npm run dev --workspace=dashboard
   # or
   cd apps/dashboard && npm run dev
   ```

## 📱 Applications

### Landing App (`/apps/landing`)
- **URL**: http://localhost:3000
- **Features**: Modern landing page with navigation, features, pricing, and blog sections
- **Tech**: Next.js, custom CSS with glass morphism effects

### Dashboard App (`/apps/dashboard`)
- **URL**: http://localhost:3001 (or next available port)
- **Features**: User management, authentication, modern table design
- **Tech**: Next.js, Ant Design, custom CSS

## 🎨 UI Components

The `packages/ui` package contains shared components like:
- `GlassButton`: Reusable button component with glass morphism effects

## 🛠️ Development

### Adding Dependencies
```bash
# Add to specific workspace
npm install package-name --workspace=landing

# Add to root
npm install package-name -W
```

### Building
```bash
# Build all apps
npm run build

# Build specific app
npm run build --workspace=landing
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will automatically detect the monorepo structure
4. Configure build settings for each app

### Netlify
1. Push your code to GitHub
2. Connect your GitHub repo to Netlify
3. Set build command: `npm run build --workspace=landing`
4. Set publish directory: `apps/landing/.next`

## 📝 Scripts

- `npm run dev` - Start development servers
- `npm run build` - Build all applications
- `npm run lint` - Run linting across all packages
- `npm run test` - Run tests across all packages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
