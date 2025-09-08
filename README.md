---
noteId: "d0456ef08af411f08678734f45e5110d"
tags: []

---

# Paddy Browser

A clean and modern web browser built with React and Electron, inspired by the Cargo browser.

## Features

- Clean, minimal user interface
- Tab-based browsing
- Dark mode support
- Address bar with search functionality
- Navigation controls (back, forward, refresh, home)

## Development

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Start the development server
npm run electron:dev
```

### Building

```bash
# Build for all platforms
npm run electron:build

# Build for macOS
npm run electron:build:mac

# Build for Windows
npm run electron:build:win
```

## Project Structure

```
├── assets/            # Static assets like icons
├── public/            # Public files and Electron main process
│   ├── electron.js    # Main Electron process
│   └── preload.js     # Preload script for IPC
├── src/               # React application source
│   ├── components/    # UI components
│   ├── pages/         # Page components
│   ├── utils/         # Utility functions
│   ├── App.js         # Main React component
│   └── index.js       # React entry point
└── package.json       # Project configuration
```

## License

MIT