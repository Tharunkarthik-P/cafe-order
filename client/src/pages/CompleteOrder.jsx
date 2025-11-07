import { useTable } from "../store/useTable";
import Red from "../assets/red.svg";
import Green from "../assets/green.svg";
import Purple from "../assets/purple.svg";
import Food1 from "../assets/food.svg";
import Served from "../assets/served.svg";
import Ordered from "../assets/ordered.svg";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFood } from "../store/useFood";

export default function Home(){
    const{ tables, fetchTables, toggleReset } = useTable();
    const { foods, fetchFood, addFood, selected, clearSelected } = useFood();
    const navigate = useNavigate();

    

    
    
    useEffect(() => {
        fetchTables();
        fetchFood();
    },[fetchTables, fetchFood]);

    const selectedTable = tables.find((t) => t.status === "selected");
    const selectedItems = selected.length;

    const added = (id) => {
        const checkAdd = selected.find((f) => f.selected === "true");
        if(checkAdd){
            return true;
        }else{
            return false;
        }
    }

    return(
        <div className="bg-[#6A29A3] ">
            <div className="bg-white rounded-t-3xl">
                <div className="absolute top-27 left-1/2 -translate-x-1/2  w-[88%] flex justify-between bg-white shadow-md p-[19px] rounded-xl">
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18 text-[#6A29A3]">{selectedTable ? selectedTable.name : "table not selected"}</p>
                        <p className="inter-m-15 text-[#999999]">Role: <span className="text-black font-medium">Waiter</span></p>
                    </div>
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18">Ground Floor</p>
                        <p className="inter-m-15 text-[#999999]">Items: <span className="text-[#FF0000] font-medium">{selectedItems}</span></p>
                    </div>
                </div>
                <div className="pt-[81px] px-[24px]">
                    <div className="flex flex-col">
                        <p className="inter-b-18">Items Ordered</p>
                        <div className="overflow-y-auto h-[27vh]">
                            {selected.map((f) => (
                            <div className="mt-[16px] flex justify-between border-b pb-2 border-[#DBDBDB]" key={f.id}>
                                <div className="" >
                                    <div className="flex gap-[16px] item-center">
                                        <img src={Food1} alt=""  className="h-[48px] w-[48px]"/>
                                        <div className="flex flex-col mt-2 gap-[1px]">
                                            <p className="inter-s-12 font-semibold">{f.name}</p>
                                            <p className="inter-r-10 text-[#777777]">{f.category}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex mt-1 gap-[20px] items-center">
                                    <div className="m-1 border border-[#009036] rounded-lg">
                                        <div className="flex items-center p-[4px] gap-[8px]">
                                            <button className="text-[#009036] font-bold">-</button>
                                            <span className="font-semibold">{f.qty}</span>
                                            <button className="text-[#009036] font-bold">+</button>
                                        </div>
                                    </div>
                                    <p className="font-bold text-[15px]">$ {f.price}</p>
                                </div>
                            </div>
                             ))}
                        </div>
                    </div>
                    <div className="pt-[32px]">
                        <h1 className="inter-b-18">Invoice Summary</h1>
                        <div className="pt-[16px]">
                            <div className="flex flex-col gap-y-[8px]">
                                <div className="flex justify-between">
                                    <p className="text-[#595959] inter-m-14">Sub Total</p>
                                    <p className="text-[#595959] inter-m-14">2,50,000</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-[#595959] inter-m-14">CGST</p>
                                    <p className="text-[#595959] inter-m-14">-4,000</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-[#595959] inter-m-14">SGST</p>
                                    <p className="text-[#595959] inter-m-14">-4,000</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-[#595959] inter-s-16">Total ($)</p>
                                    <p className="inter-s-20">-4,000</p>
                                </div>
                               
                            </div>
                        </div>
                    </div>
                    <div className="pt-[60px] mb-[30px]">
                            <button 
                            onClick={()=> navigate("/done")}
                            className="inter-b-22 text-white text-center py-[19px] w-full bg-[#6A29A3] rounded-lg">
                                Complete Order
                            </button>
                        </div>
                </div>
                
            </div>
        </div>
    );
}