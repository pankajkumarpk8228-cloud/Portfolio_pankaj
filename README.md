# Pankaj Kumar Portfolio

A modern, full-stack portfolio website built with React, TypeScript, Express, and Three.js.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
cd Pankaj-Portfolio
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at **http://localhost:5000**

### Production Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Push database schema changes

## 🛠️ Troubleshooting

### PowerShell Execution Policy Error

If you encounter PowerShell execution policy errors, you can:

1. **Use the wrapper scripts** (recommended):
   ```powershell
   .\run-dev.cmd
   .\run-build.cmd
   .\run-start.cmd
   ```

2. **Fix PowerShell policy** (one-time setup):
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Use cmd instead**:
   ```cmd
   cmd /c npm run dev
   ```

### Port Already in Use

If port 5000 is already in use, set the PORT environment variable:

```powershell
$env:PORT=3000; npm run dev
```

### Add Your Profile Image

This project expects a profile image at `client/public/profile.jpg` (used in the site header). You can add your image two ways:

- Manually: copy your image from your desktop into the project `client/public` folder. Example (PowerShell):

```powershell
Copy-Item -Path "C:\Users\Hp\OneDrive\Desktop\profile.jpg" -Destination "client\public\profile.jpg" -Force
```

- Use the helper script (Windows PowerShell) included with the repo. From the repo root run:

```powershell
.\script\copy-profile.ps1
```

To specify a different source or destination path:

```powershell
.\script\copy-profile.ps1 -Source "C:\path\to\your\photo.jpg" -Dest "client\public\profile.jpg"
```

If the image is not present, the header will fall back to showing the site owner name.

## 📁 Project Structure

```
Pankaj-Portfolio/
├── client/          # React frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities and data
│   └── index.html
├── server/          # Express backend
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   └── storage.ts   # Data storage layer
├── shared/          # Shared TypeScript schemas
└── dist/            # Production build output
```

## 🎨 Features

- Modern React UI with Tailwind CSS
- 3D animations with Three.js
- Responsive design
- Contact form with validation
- Project showcase
- Skills visualization
- Experience timeline

## 🔧 Technologies

- **Frontend**: React, TypeScript, Tailwind CSS, Three.js, Framer Motion
- **Backend**: Express, Node.js
- **Build Tools**: Vite, esbuild
- **Validation**: Zod

## 📄 License

MIT







