import ReactDOM from "react-dom/client";
import SaveWidget from "@/components/SaveWidget";
import "@/assets/tailwind.css";

export default defineContentScript({
    matches: ["*://*.pathofexile.com/trade2*"],
    runAt: "document_idle",
    cssInjectionMode: "ui",

    async main(ctx) {
        console.log("[POE2 Saver] Mounting Floating Widget...");

        const ui = await createShadowRootUi(ctx, {
            name: "poe2-trade-saver-widget",
            position: "inline",
            anchor: "body",
            append: "last",
            onMount: (uiContainer, shadowRoot) => {
                uiContainer.classList.add("poe-trade-saver-root"); // Apply the base font size class
                const root = ReactDOM.createRoot(uiContainer);
                root.render(<SaveWidget />);
                return root;
            },
            onRemove: (root) => {
                root?.unmount();
            },
        });

        ui.mount();
    },
});
