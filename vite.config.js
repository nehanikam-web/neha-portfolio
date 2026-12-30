import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const pages=['index','about','projects','dreamsonwheel','wanderwise','skills','contact'];
export default defineConfig({
  appType:'mpa',
  plugins:[react()],
  build:{rollupOptions:{input:Object.fromEntries(pages.map(p=>[p,`${p}.html`]))}}
});
