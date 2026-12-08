// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    fonts: [
        {
            provider: fontProviders.google(),
            name: "Google Sans",
            cssVariable: "--font-google-sans",
            weights: [400, 500]
        }
    ]
});
