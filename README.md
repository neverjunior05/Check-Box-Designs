# Checkbox Showcase

A polished, interactive showcase of custom checkbox designs built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Animated checks** — pop, bounce, line-draw, rotate, elastic snap, 3D flip, slide-in, and squircle-morph transitions.
- **Creative check marks** — gradient fill, neon glow, glassmorphism, outline stroke, 3D press, soft pastel, sparkle burst, heart, star, and squircle styles.
- **Icon variations** — meaningful icon toggles such as lock/unlock, eye/eye-off, bell/bell-off, volume, sun/moon, thumbs up/down, and bookmark save.
- **Indeterminate states** — cycle through unchecked, checked, and indeterminate with four different dash animations.
- **Group selections** — parent-child checkbox groups that automatically compute checked and indeterminate states.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for production

```bash
npm run build
```

The production build is output to the `dist/` directory.

## Project Structure

```
.
├── src/
│   ├── App.tsx                          # Main entry component
│   ├── main.tsx                         # Application mount point
│   ├── index.css                        # Tailwind CSS entry
│   ├── utils/
│   │   └── cn.ts                        # Tailwind class-merge helper
│   └── components/
│       ├── Section.tsx                  # Card wrapper for each showcase section
│       ├── AnimatedCheckbox.tsx         # Motion-driven check animations
│       ├── CreativeCheckbox.tsx         # Artistic checkbox styles
│       ├── IconCheckbox.tsx             # Icon-based toggle checkboxes
│       ├── IndeterminateCheckbox.tsx    # Indeterminate state demos
│       └── GroupSelection.tsx           # Parent-child group selections
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## License

MIT
