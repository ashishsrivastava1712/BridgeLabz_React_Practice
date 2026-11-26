/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : vite.config
 * Logic  : Configures Vite with the official React plugin for JSX compilation and Fast Refresh.
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
