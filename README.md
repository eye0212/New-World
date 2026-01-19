# New World - Neural Society Simulation

A futuristic landing page featuring an interactive 3D neural network visualization built with React, Three.js, and Framer Motion.

## Features

- **Interactive 3D Face Network** - A geometric face structure made of interconnected nodes that responds to mouse movement and scrolling
- **Real-time Hover Effects** - Hover over individual nodes to see connection highlights and node information
- **Parallax Scrolling** - The 3D visualization rotates and zooms as you scroll
- **Professional Dark Theme** - Cerulean accent colors on a near-black background
- **Custom Cursor** - Subtle cursor effects that enhance the futuristic feel
- **Responsive Design** - Works across desktop and mobile devices

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Three.js / React Three Fiber** - 3D graphics
- **Framer Motion** - Animations
- **Tailwind CSS v4** - Styling

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
src/
├── components/       # UI components (Navbar, Footer, CursorEffects)
├── sections/         # Page sections (HeroSection)
├── visuals/          # 3D visualizations (SocietyNetwork, GlobalNetwork)
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles and theme variables
```

## Color Palette

| Variable              | Color     | Usage           |
| --------------------- | --------- | --------------- |
| `--color-void-deep`   | `#050508` | Background      |
| `--color-primary`     | `#4a90a4` | Cerulean accent |
| `--color-text-bright` | `#f4f4f5` | Primary text    |
| `--color-text-dim`    | `#a1a1aa` | Secondary text  |

## License

MIT
