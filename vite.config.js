import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Copy our newly generated images over to public/ on Vite startup
try {
  const sourceDir = 'C:/Users/ZonSource/.gemini/antigravity/brain/9c23435e-88de-4ef4-aafe-afcdcbe24550';
  const targetDir = 'C:/Users/ZonSource/Desktop/react/public';
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  const ASSETS = [
    'aujla_about_1772535546056.png',
    'aujla_album1_1772535563582.png',
    'aujla_album2_1772535587529.png',
    'aujla_album3_1772535605319.png',
    'aujla_hero_1772535516390.png',
    'aujla_hero_v2_1772536932247.png',
  ];
  ASSETS.forEach(f => {
    const src = path.join(sourceDir, f);
    const dest = path.join(targetDir, f);
    if (fs.existsSync(src) && !fs.existsSync(dest)) {
      fs.copyFileSync(src, dest);
      console.log('Injected asset: ' + f);
    }
  });
} catch (e) {
  console.error("Asset import error:", e);
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
