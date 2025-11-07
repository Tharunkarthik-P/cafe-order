import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFood = create(
    persist(
        (set, get) => ({
            foods: [],
            selected: [],
            already:false,
            
            fetchFood: async() =>{
                const res = await fetch("http://localhost:8000/foodItems");
                const data = await res.json();
                set({ foods: data });
            },
            // addFood: (id) => {
            //     const { foods, selected } = get();
            //     const select = foods.find((t) => t.id === id);
            //     const selectedFood = [...selected, {...select}];
            //     // const selectedFood = selected.map((t) => t.id === select.id ? {...selected, ...select.t, quantity : t.quantity + 1 }: t)
            //     set({ selected : selectedFood });
            // },

            // addFood: (id) => {
            //     const { foods, selected } =get();
            //     const selectedFood = foods.find((t) => t.id === id);
            //     const existingFood = selected.find((t) => t.id === id);
            //     if(existingFood) {
            //         const updatedSelected = {...selected, qty: existingFood.qty + 1 };
            //         set({ selected : updatedSelected });
            //     }else{
            //         const newSelect = [...selected, {...selectedFood, qty: 1, selected: true}];
            //         set({ selected : newSelect});
            //     }
            // },
            // addFood: (id) => {
            //     const { foods, selected } =get();
            //     const selectedFood = foods.find((t) => t.id === id);
            //     const existingFood = selected.find((t) => t.id === id);
            //     const updated = selected.map((t) => t.id ===id) ? [...selected, {...t, qty: t.qty + 1}] : [...selected, {...t, qty : 1}];
            //     set({selected: updated})
                
            // },
            addFood: (id) => {
                const { foods, selected } =get();
                const selectedFood = foods.find((t) => t.id === id);
                const existingFood = selected.find((t) => t.id === id);
                if(existingFood) {
                    const updatedSelected = [...selected, {...existingFood, qty: existingFood.qty + 1 }];
                    set({ selected : updatedSelected });
                }else{
                    const newSelect = [...selected, {...selectedFood, qty: 1, selected: true}];
                    set({ selected : newSelect});
                }
            },
            
            toggleServe: (id) => {
               const { selected } = get();
               const selectedFood = selected.find((f)=> f.id === id);
               const newSelected = selected.filter((f) => f.id !== id);
               const updatedSelected = selectedFood ? [...newSelected, {...selectedFood, selected: false}] : [...selected];
               set({ selected: updatedSelected})
                
            },
            removeFood: (id) => {
                const{ selected } = get();
                const updatedselected = selected.filter((t) => t.id !== id);
                set({ selected : updatedselected });
            },
            inc: (id) => {
                const { selected } = get();
                const increase = selected.map((t) => t.id === id ? {...t, quantity: t.quantity + 1} : t);
                set({ selected : increase });
            },
            dec: (id) => {
                const { selected } = get();
                const increase = selected.map((t) => t.id === id ? {...t, quantity: t.quantity - 1} : t);
                set({ selected : increase });
            },
            alreadyAdded: (id) => {
                const { selected } = get();
                const done = selected.find((r) => r.id === id);
                set({alreadyAdded : true});
            },
            clearSelected: ()=> set({ selected : []})
        }),
        {name : "selected-food"}
    )
)