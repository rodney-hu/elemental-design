import path from 'node:path';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setBrowserExecutable(
  '/Users/hu/Library/Caches/ms-playwright/chromium_headless_shell-1194/chrome-mac/headless_shell',
);

Config.overrideWebpackConfig((currentConfig) => {
  const dsRoot = path.resolve(process.cwd(), '../design-system');
  return {
    ...currentConfig,
    resolve: {
      ...currentConfig.resolve,
      alias: {
        ...(currentConfig.resolve?.alias ?? {}),
        '@ds': path.join(dsRoot, 'components'),
        '@ds-styles': path.join(dsRoot, 'styles.css'),
      },
      // Ensure React inside ../design-system/components resolves to reel's single React instance
      modules: [
        path.resolve(process.cwd(), 'node_modules'),
        ...(currentConfig.resolve?.modules ?? ['node_modules']),
      ],
    },
  };
});
