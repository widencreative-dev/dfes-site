import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dfesdobrasil.com.br',
  devToolbar: { enabled: false },
  // Safari antigo precisa do prefixo -webkit- no desfoque (glassmorphism)
  vite: { build: { cssTarget: ['chrome107', 'safari15', 'firefox104'] } },
});
