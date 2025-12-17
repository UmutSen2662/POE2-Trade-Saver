import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// See https://wxt.dev/api/config.html
export default defineConfig({
    modules: ["@wxt-dev/module-react"],
    manifest: {
        name: 'POE2 Trade Saver',
        description: 'Save and organize your Path of Exile 2 trade searches instantly. Manage filters and reopen complex searches with one click.',
        version: '1.0.0',
        permissions: ["storage"],
        host_permissions: ["*://*.pathofexile.com/*"],
    },
    vite: () => ({
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "src"),
            },
        },
    }),
    webExt: {
        binaries: {
            chrome: "C:\\Users\\Umut\\AppData\\Local\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
        },
    },
});
