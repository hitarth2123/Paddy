const { notarize } = require('electron-notarize');
const path = require('path');

exports.default = async function notarizing(context) {
  const { electronPlatformName, appOutDir } = context;
  
  // Only notarize on macOS builds
  if (electronPlatformName !== 'darwin') {
    return;
  }

  // Skip if not running in CI environment and no Apple ID is provided
  if (!process.env.CI && !process.env.APPLE_ID) {
    console.log('Skipping notarization: Not in CI and no Apple ID provided');
    return;
  }

  const appName = context.packager.appInfo.productFilename;
  const appPath = path.join(appOutDir, `${appName}.app`);

  console.log(`Notarizing ${appName} at ${appPath}`);

  try {
    await notarize({
      appBundleId: 'com.paddy.browser',
      appPath,
      appleId: process.env.APPLE_ID,
      appleIdPassword: process.env.APPLE_ID_PASSWORD,
      ascProvider: process.env.APPLE_TEAM_ID,
    });
    console.log(`Successfully notarized ${appName}`);
  } catch (error) {
    console.error('Notarization failed:', error);
    throw error;
  }
};