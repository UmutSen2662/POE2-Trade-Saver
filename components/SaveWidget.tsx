import { useState, useRef, useEffect } from "react";
import { browser } from "wxt/browser";
import "@/assets/tailwind.css";
import { SavedFilter } from "@/utils/types";

export default function SaveWidget() {
    const [isEditing, setIsEditing] = useState(false);
    const [filterName, setFilterName] = useState("");
    const widgetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
                setIsEditing(false);
            }
        }

        if (isEditing) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isEditing]);

    const handleSave = async () => {
        if (!filterName.trim()) return;

        const newFilter: SavedFilter = {
            id: crypto.randomUUID(),
            name: filterName.trim(),
            url: window.location.href,
            createdAt: Date.now(),
        };

        try {
            const items = await browser.storage.local.get("savedFilters");
            const filters: SavedFilter[] = (items.savedFilters as SavedFilter[]) || [];
            const updatedFilters = [...filters, newFilter];
            await browser.storage.local.set({ savedFilters: updatedFilters });

            console.log("Filter saved:", newFilter);
            setIsEditing(false);
            setFilterName("");
            alert("Filter saved successfully!");
        } catch (error) {
            console.error("Failed to save filter:", error);
            alert("Failed to save filter.");
        }
    };

    const positionClasses = "!fixed top-16 right-6 z-[9999]";

    if (isEditing) {
        return (
            <div
                ref={widgetRef}
                onMouseDown={(e) => e.stopPropagation()}
                className={`${positionClasses} poe-container p-[12px] shadow-2xl flex flex-col gap-3 w-[320px] animate-in fade-in slide-in-from-right-4 border border-[#1e2124]`}
            >
                <div className="flex justify-between items-center">
                    <h3 className="poe-text !text-[16px] !font-bold">Save Current Search</h3>
                    <button onClick={() => setIsEditing(false)} className="poe-secondary-btn !h-[24px] !px-2">
                        <span className="poe-btn-text">✕</span>
                    </button>
                </div>

                <input
                    type="text"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSave()}
                    placeholder="e.g. evasion boots..."
                    className="poe-input"
                    autoFocus
                />

                <div className="flex justify-end gap-2 mt-2">
                    <button onClick={() => setIsEditing(false)} className="poe-secondary-btn">
                        <span className="poe-btn-text">Cancel</span>
                    </button>
                    <button onClick={handleSave} className="poe-primary-btn">
                        <span className="poe-btn-text">Save</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <button onClick={() => setIsEditing(true)} className={`${positionClasses} poe-primary-btn shadow-xl`}>
            <span className="poe-btn-text">Save Filter</span>
        </button>
    );
}
