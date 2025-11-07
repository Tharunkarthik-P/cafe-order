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
    const{ tables, fetchTables } = useTable();
    const { foods, fetchFood, addFood, selected, toggleServe } = useFood();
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
        <div className="bg-[#6A29A3]">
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
                        <div className=" overflow-y-auto h-[46vh]">
                            {selected.map((f,i) => (
                            <div className="mt-[16px] flex justify-between border-b pb-2 border-[#DBDBDB]">
                                
                                    <div className="" key={f.id}>
                                    <div className="flex gap-[16px] item-center">
                                        <img src={Food1} alt=""  className="h-[48px] w-[48px]"/>
                                        <div className="flex flex-col mt-2 gap-[1px]">
                                            <p className="inter-s-12 font-semibold">{f.name}</p>
                                            <p className="inter-r-10 text-[#777777]">{f.category}</p>
                                        </div>
                                   </div>
                                </div>
                               
                                <button
                                    onClick={()=> toggleServe(f.id)}
                                >
                                    {f.selected === true ? <img src={Ordered} alt="" /> : <img src={Served} alt="" />  }
                                    {/* {f.selected === true ? " nothing" : <img src={Served} alt="" />} */}
                                </button>
                            </div>
                             ))}
                        </div>
                    </div>
                    <div className="pt-[87px] mb-[30px]">
                            <button 
                            onClick={()=> navigate("/completeorder")}
                            className="inter-b-22 text-white text-center py-[19px] w-full bg-[#6A29A3] rounded-lg">
                                Generate Bill
                            </button>
                        </div>
                </div>
                
            </div>
        </div>
    );
}