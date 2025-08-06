#!/usr/bin/env node

/**
 * Simple deployment verification script
 * Checks if all required files exist after build
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("🔍 Verifying build output for deployment...\n");

const distPath = path.join(__dirname, "dist");
const requiredFiles = ["index.html", "assets"];

let allGood = true;

// Check if dist directory exists
if (!fs.existsSync(distPath)) {
  console.error('❌ dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

// Check required files
requiredFiles.forEach((file) => {
  const filePath = path.join(distPath, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file} - Found`);
  } else {
    console.error(`❌ ${file} - Missing`);
    allGood = false;
  }
});

// Check assets directory contents
const assetsPath = path.join(distPath, "assets");
if (fs.existsSync(assetsPath)) {
  const assets = fs.readdirSync(assetsPath);
  console.log(`\n📁 Assets directory contains ${assets.length} files:`);

  // Check for essential asset types
  const hasCSS = assets.some((f) => f.endsWith(".css"));
  const hasJS = assets.some((f) => f.endsWith(".js"));
  const hasImages = assets.some((f) => f.match(/\.(png|jpg|jpeg|svg)$/));

  console.log(`   CSS files: ${hasCSS ? "✅" : "❌"}`);
  console.log(`   JS files: ${hasJS ? "✅" : "❌"}`);
  console.log(`   Images: ${hasImages ? "✅" : "❌"}`);

  if (!hasCSS || !hasJS || !hasImages) {
    allGood = false;
  }
}

// Check index.html size (should be reasonable)
const indexPath = path.join(distPath, "index.html");
if (fs.existsSync(indexPath)) {
  const stats = fs.statSync(indexPath);
  const sizeKB = Math.round(stats.size / 1024);
  console.log(`\n📄 index.html size: ${sizeKB}KB`);

  if (sizeKB > 500) {
    console.warn(`⚠️  Large HTML file (${sizeKB}KB). Consider optimization.`);
  }
}

console.log("\n" + "=".repeat(50));

if (allGood) {
  console.log("🎉 Build verification passed! Ready for deployment.");
  console.log("\n📋 Next steps:");
  console.log("   1. Push to Git repository");
  console.log("   2. Connect repository to Netlify");
  console.log("   3. Or manually deploy dist/ folder to Netlify");
  console.log("\n🚀 Deployment commands:");
  console.log("   npm run build     # Build for production");
  console.log("   npm run preview   # Preview build locally");
} else {
  console.error("❌ Build verification failed. Please check the errors above.");
  process.exit(1);
}
