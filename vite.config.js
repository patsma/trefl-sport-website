import { defineConfig } from "vite";

export default defineConfig({
  // Base URL for deployment - adjust if deploying to a subdirectory
  base: "./",

  // Build configuration
  build: {
    // Output directory for built files
    outDir: "dist",

    // Assets directory within outDir
    assetsDir: "assets",

    // Generate manifest for asset tracking
    manifest: false,

    // Rollup options for advanced configuration
    rollupOptions: {
      input: {
        main: "./index.html",
      },
    },
  },

  // Dev server configuration
  server: {
    port: 3000,
    open: true,
    host: true,
  },

  // Asset handling
  assetsInclude: [
    "**/*.svg",
    "**/*.png",
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.gif",
    "**/*.webp",
  ],
});
