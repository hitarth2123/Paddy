const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

console.log(`${colors.cyan}=== Paddy Browser Build Test ====${colors.reset}\n`);

// Check if build directory exists
const buildDir = path.join(__dirname, '..', 'build');
if (!fs.existsSync(buildDir)) {
  console.log(`${colors.yellow}Build directory not found. Running build script...${colors.reset}`);
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log(`${colors.green}✓ Build completed successfully${colors.reset}`);
  } catch (error) {
    console.error(`${colors.red}✗ Build failed${colors.reset}`);
    process.exit(1);
  }
} else {
  console.log(`${colors.green}✓ Build directory exists${colors.reset}`);
}

// Check for required Electron files in build directory
const requiredFiles = ['electron.js', 'preload.js'];
let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(buildDir, file);
  if (fs.existsSync(filePath)) {
    console.log(`${colors.green}✓ ${file} exists in build directory${colors.reset}`);
  } else {
    console.log(`${colors.red}✗ ${file} missing from build directory${colors.reset}`);
    allFilesExist = false;
  }
});

// Check for index.html in build directory
if (fs.existsSync(path.join(buildDir, 'index.html'))) {
  console.log(`${colors.green}✓ index.html exists in build directory${colors.reset}`);
} else {
  console.log(`${colors.red}✗ index.html missing from build directory${colors.reset}`);
  allFilesExist = false;
}

// Check electron-builder.json configuration
const configPath = path.join(__dirname, '..', 'electron-builder.json');
if (fs.existsSync(configPath)) {
  console.log(`${colors.green}✓ electron-builder.json exists${colors.reset}`);
  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    console.log(`${colors.cyan}Build configuration:${colors.reset}`);
    console.log(`  - App ID: ${config.appId}`);
    console.log(`  - Product Name: ${config.productName}`);
    console.log(`  - Output Directory: ${config.directories.output}`);
  } catch (error) {
    console.error(`${colors.red}✗ Error parsing electron-builder.json${colors.reset}`);
  }
} else {
  console.log(`${colors.red}✗ electron-builder.json missing${colors.reset}`);
  allFilesExist = false;
}

// Check package.json for build scripts
const packagePath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(packagePath)) {
  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    if (packageJson.scripts && packageJson.scripts['electron:build']) {
      console.log(`${colors.green}✓ electron:build script exists in package.json${colors.reset}`);
    } else {
      console.log(`${colors.red}✗ electron:build script missing from package.json${colors.reset}`);
    }
  } catch (error) {
    console.error(`${colors.red}✗ Error parsing package.json${colors.reset}`);
  }
}

// Summary
if (allFilesExist) {
  console.log(`\n${colors.green}✓ All required files for building are present${colors.reset}`);
  console.log(`\n${colors.cyan}To build the application for your platform (${os.platform()}), run:${colors.reset}`);
  
  if (os.platform() === 'darwin') {
    console.log('  npm run electron:build:mac');
  } else if (os.platform() === 'win32') {
    console.log('  npm run electron:build:win');
  } else if (os.platform() === 'linux') {
    console.log('  npm run electron:build:linux');
  } else {
    console.log('  npm run electron:build');
  }
} else {
  console.log(`\n${colors.red}✗ Some required files are missing. Please fix the issues above before building.${colors.reset}`);
}