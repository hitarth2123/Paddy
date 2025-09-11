---
noteId: "d0456ef08af411f08678734f45e5110d"
tags: []

---

# Paddy Browser

A clean and modern web browser built with React and Electron, inspired by the Cargo browser.

## Features

- Clean, minimal user interface
- Tab-based browsing with favicon support
- Dark mode toggle with persistent theme settings
- Address bar with search functionality via DuckDuckGo
- Navigation controls (back, forward, refresh, home)
- Context-based state management for browser functionality
- Responsive design with custom scrollbars and animations

## Development

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- For macOS notarization (optional): Apple Developer account

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/paddy.git
cd paddy

# Install dependencies
npm install

# Start the development server
npm run electron:dev
```

### Development Environment

```bash
# Start the development server on macOS
npm run electron:dev:mac

# Start the development server on Windows
npm run electron:dev:win

# Run React app without Electron (for UI development only)
npm start
```

The development server will start both the React application and the Electron process. The Electron window will automatically load the React app from the development server.

### Building

```bash
# Build for all platforms
npm run electron:build

# Build for macOS
npm run electron:build:mac

# Build for Windows
npm run electron:build:win

# Build for Linux
npm run electron:build:linux

# Test build configuration
npm run test:build
```

### Testing

```bash
# Run tests
npm test

# Verify build configuration
npm run test:build
```

## Project Structure

```
├── assets/            # Static assets like icons
├── build/             # Build output and configuration
│   └── entitlements.mac.plist  # macOS entitlements
├── public/            # Public files and Electron main process
│   ├── electron.js    # Main Electron process
│   ├── preload.js     # Preload script for IPC
│   ├── index.html     # HTML entry point
│   └── manifest.json  # Web app manifest
├── scripts/           # Build and utility scripts
│   ├── copy-electron-files.js  # Copy script for build
│   └── test-build.js  # Build verification script
├── src/               # React application source
│   ├── components/    # UI components
│   │   ├── Titlebar.js  # Browser titlebar with navigation
│   │   ├── Tabs.js      # Tab management component
│   │   └── WebviewContainer.js  # Webview management
│   ├── pages/         # Page components
│   │   ├── HomePage.js  # Welcome/home page
│   │   └── ErrorPage.js # Error handling page
│   ├── utils/         # Utility functions
│   │   ├── BrowserContext.js  # Browser state management
│   │   ├── theme.js          # Theme configuration
│   │   └── urlUtils.js       # URL processing utilities
│   ├── __tests__/     # Test files
│   ├── App.js         # Main React component
│   ├── index.js       # React entry point
│   └── index.css      # Global styles
├── .github/workflows/ # CI/CD configuration
├── electron-builder.json  # Build configuration
├── notarize.js       # macOS notarization script
└── package.json      # Project configuration
```

## Deployment

The project includes GitHub Actions workflows for automated builds and releases. When you push a tag starting with 'v' (e.g., v1.0.0), it will automatically build the application for macOS, Windows, and Linux and create a GitHub release with the artifacts.

### macOS Notarization

For macOS builds, you can enable notarization by setting the following environment variables:

```
APPLE_ID=your.apple.id@example.com
APPLE_ID_PASSWORD=app-specific-password
APPLE_TEAM_ID=team-id
```

## License

MIT