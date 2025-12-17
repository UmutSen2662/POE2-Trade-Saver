import { useState, useEffect } from "react";
import { browser } from "wxt/browser";
import { SavedFilter } from "@/utils/types";

export default function App() {
    const [filters, setFilters] = useState<SavedFilter[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState("");

    useEffect(() => {
        loadFilters();
    }, []);

    const loadFilters = async () => {
        const items = await browser.storage.local.get("savedFilters");
        const loadedFilters = (items.savedFilters as SavedFilter[]) || [];
        setFilters(loadedFilters);
    };

    const handleOpen = (url: string) => {
        browser.tabs.create({ url });
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm("Are you sure you want to delete this filter?")) return;

        const updatedFilters = filters.filter((f) => f.id !== id);
        await browser.storage.local.set({ savedFilters: updatedFilters });
        setFilters(updatedFilters);
    };

    const startEditing = (filter: SavedFilter, e: React.MouseEvent) => {
        e.stopPropagation();
        setEditingId(filter.id);
        setEditName(filter.name);
    };

    const saveEdit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!editName.trim()) return;

        const updatedFilters = filters.map((f) => (f.id === editingId ? { ...f, name: editName.trim() } : f));

        await browser.storage.local.set({ savedFilters: updatedFilters });
        setFilters(updatedFilters);
        setEditingId(null);
        setEditName("");
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditName("");
    };

    return (
        <div className="h-full flex flex-col p-4 bg-[#101014] text-[#dfcfbd] overflow-y-auto">
            <header className="mb-4 border-b border-[#3e3e3e] pb-2 flex justify-between items-center">
                <h1 className="text-xl font-bold font-serif text-[#aa9e82]">Trade Saver</h1>
                <span className="text-xs text-gray-500">{filters.length} saved</span>
            </header>

            {filters.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                    <p>No saved searches yet.</p>
                    <p className="text-sm mt-2">Go to the trade site and click "Save Filter"!</p>
                </div>
            ) : (
                <ul className="space-y-2">
                    {filters.map((filter) => (
                        <li
                            key={filter.id}
                            onClick={() => handleOpen(filter.url)}
                            className="bg-[#1e2124] border border-[#3e3e3e] p-3 rounded cursor-pointer hover:border-[#aa9e82] hover:bg-[#25282d] transition-colors group"
                        >
                            {editingId === filter.id ? (
                                <form
                                    onSubmit={saveEdit}
                                    onClick={(e) => e.stopPropagation()}
                                    onBlur={(e) => {
                                        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                                            cancelEdit();
                                        }
                                    }}
                                    className="flex gap-2"
                                >
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="bg-[#000] border border-[#3e3e3e] text-[#dfcfbd] px-2 py-1 rounded text-sm flex-1 focus:outline-none focus:border-[#aa9e82]"
                                        autoFocus
                                    />
                                    <button
                                        type="submit"
                                        className="text-green-500 h-[32px] w-[32px] hover:bg-[#3e3e3e] rounded flex items-center justify-center transition-colors"
                                        title="Save"
                                    >
                                        ✓
                                    </button>
                                </form>
                            ) : (
                                <div className="flex justify-between items-center">
                                    <div className="flex-1 min-w-0">
                                        <div className="font-bold truncate text-[#aa9e82]">{filter.name}</div>
                                        <div className="text-xs text-gray-500 truncate">
                                            {new Date(filter.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div className="flex h-[32px] gap-1 opacity-0 group-hover:opacity-100 text-[13px] transition-opacity">
                                        <button
                                            onClick={(e) => startEditing(filter, e)}
                                            className="p-1 w-[32px] hover:bg-[#3e3e3e] rounded text-blue-400"
                                            title="Rename"
                                        >
                                            ✎
                                        </button>
                                        <button
                                            onClick={(e) => handleDelete(filter.id, e)}
                                            className="p-1 w-[32px] hover:bg-[#3e3e3e] rounded text-red-400"
                                            title="Delete"
                                        >
                                            🗑
                                        </button>
                                    </div>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
