import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shop: resolve(__dirname, 'shop.html'),
        sourcing: resolve(__dirname, 'sourcing.html'),
        deploy: resolve(__dirname, 'deploy.html'),
        guides: resolve(__dirname, 'guides.html'),
        waterWellDrill: resolve(__dirname, 'water-well-drill.html'),
        solarRainwaterPurifier: resolve(__dirname, 'solar-rainwater-purifier.html'),
        solarColdRoom: resolve(__dirname, 'solar-cold-room.html'),
        solarCropDryer: resolve(__dirname, 'solar-crop-dryer.html'),
      },
    },
  },
});
