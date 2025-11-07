import { create } from "zustand";
import { persist } from "zustand/middleware";
import { selected } from "./useFood";
import { tables } from "./useTable";
export const useOrder = create(
    persist(
        (set, get) =>({
            orders: [],

            fetchOrder: async ()=>{
                const res = await fetch("http://localhost:8000/orders");
                const data = await res.json();
                set({ orders : data });
            },

            
        })
    )
)