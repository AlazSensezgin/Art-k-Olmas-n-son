import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Cast process to any to avoid TS error when @types/node is missing or inconsistent
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    base: './', // GitHub Pages ve alt klasörlerde çalışması için gerekli
    define: {
      // DİKKAT: Bu işlem API anahtarını derlenen JavaScript kodunun içine gömer.
      // Güvenlik için Google Cloud Console üzerinden bu anahtara "HTTP Referrer" kısıtlaması
      // getirerek sadece kendi alan adınızda (domain) çalışmasını sağlamalısınız.
      // Bkz: YAYINLAMA_REHBERI.txt
      'process.env.API_KEY': JSON.stringify(env.VITE_API_KEY)
    }
  };
});