import { create } from "zustand";

export const useTable = create(
    (set, get) => ({
        tables: [],

        fetchTables: async()=> {
            const res = await fetch("http://localhost:8000/tables");
            const data = await res.json();
            set({ tables: data });
        },
        toggleStatus: async (id) => {
            const { tables } = get();
            const updatedTables = tables.map((t) =>
            t.id === id ? { ...t, status: t.status === "selected" ? "available" : "selected" } : t
            );
            set({ tables: updatedTables });
            await fetch(`http://localhost:8000/tables/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "selected" }),
            });
        },
       
        toggleReset: async (id) => {
            const { tables } = get();
            const updatedTables = tables.map((t) =>
            t.id === id ? { ...t, status: t.status === "selected" ? "available" : "selected" } : t
            );
            set({ tables: updatedTables });

            await fetch(`http://localhost:8000/tables/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "available" }),
            });
        },
    })
)