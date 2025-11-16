import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    app: {
        head: {
            title: "Foodify",
            titleTemplate: "Foodify",
            htmlAttrs: {
                dir: 'ltr',
                lang: 'en',
            },
        }
    },
    css: [
        './assets/icons/iconly.css',
        './assets/fonts/plus-jakarta-sans.css',
        './assets/css/tailwind.css'
    ],
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    modules: ['nuxt-swiper'],
});