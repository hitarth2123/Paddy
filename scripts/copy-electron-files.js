const fs = require('fs');
const path = require('path');

// Define source and destination directories
const sourceDir = path.join(__dirname, '..', 'public');
const destDir = path.join(__dirname, '..', 'build');

// Files to copy (only Electron-specific files)
const filesToCopy = ['electron.js', 'preload.js'];

// Ensure the build directory exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Copy each file
filesToCopy.forEach(file => {
  const sourcePath = path.join(sourceDir, file);
  const destPath = path.join(destDir, file);
  
  // Check if source file exists
  if (fs.existsSync(sourcePath)) {
    // Copy the file
    fs.copyFileSync(sourcePath, destPath);
    console.log(`Copied ${file} to build directory`);
  } else {
    console.warn(`Warning: ${file} not found in ${sourceDir}`);
  }
});

console.log('Electron files copy completed!');