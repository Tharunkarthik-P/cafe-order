import { useTable } from "../store/useTable";
import Food from "../assets/food.svg";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFood } from "../store/useFood";

export default function Home(){
    const{ tables, fetchTables } = useTable();
    const { foods, fetchFood, addFood, selected } = useFood();
    const navigate = useNavigate();
    
    useEffect(() => {
        fetchTables();
        fetchFood();
    },[fetchTables, fetchFood]);

    const selectedTable = tables.find((t) => t.status === "selected");

    

    return(
        <div className="bg-[#6A29A3]">
            <div className="bg-white rounded-t-3xl">
                <div className="absolute top-27 left-1/2 -translate-x-1/2  w-[88%] flex justify-between bg-white shadow-md p-[19px] rounded-xl">
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18 text-[#6A29A3]">{selectedTable ? selectedTable.name : "table not selected"}</p>
                        <p className="inter-m-15 text-[#999999]">Role: <span className="text-black font-medium">Waiter</span></p>
                    </div>
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18">Ground Floor</p>
                        <p className="inter-m-15 text-[#999999]">Items: <span className="text-[#FF0000] font-medium">{selected.length >9 || selected.length === 0 ? selected.length : `0${selected.length}`}</span></p>
                    </div>
                </div>
                <div className="pt-[81px] px-[24px]">
                    <div className="flex flex-col">
                        <p className="inter-b-18">Items Available</p>
                        <div className="mt-[32px]  overflow-y-auto h-[49vh]">
                            <div className="grid grid-cols-3 gap-x-[13.5px] gap-y-[32px]">
                                {foods.map((f) => (
                                    <div className="flex flex-col" key={f.id}>
                                        <img src={Food} alt="" />
                                        <div className="flex justify-center">
                                            <button
                                            onClick={()=> addFood(f.id)}
                                            className="relative translate-x-3 -translate-y-12 text-[#6A29A3] border border-2 border-[#6A29A3] px-[16px] py-[8px] rounded-lg bg-white cursor-pointer font-bold"
                                        >
                                            {selected.find((t) => t.id === f.id) ? (
                                                <>
                                                <div className="flex gap-3">
                                                    <span className="text-[14px]">-</span>
                                                    <span className="text-[14px]">{selected.find((t) => t.id === f.id).qty}</span>
                                                    <span className="text-[14px]">+</span>
                                                </div>
                                                </>
                                            ) : "ADD"}
                                            
                                        </button>
                                        </div>
                                        <p className="inter-b-16 -mt-[24px]">{f.name}</p>
                                        <p className="inter-r-10 text-[#777777]">{f.category}</p>
                                        <p className="inter-s-12 font-semibold">$ {f.price}</p>
                                    </div>      
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="mt-[30px] mb-[30px] w-full">
                            <Link to="/bill">
                                <button
                                    className="inter-b-22 text-white text-center py-[19px] w-full bg-[#6A29A3] rounded-lg">
                                Take Order
                                </button>
                                
                            </Link>
                        </div>
                </div>
                
            </div>
        </div>
    );
}