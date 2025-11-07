import { useTable } from "../store/useTable";
import Red from "../assets/red.svg";
import Green from "../assets/green.svg";
import Purple from "../assets/purple.svg"
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home(){
    const{ tables, fetchTables, toggleStatus, toggleReset } = useTable();
    const navigate = useNavigate();
    
    useEffect(() => {
        fetchTables();
    },[fetchTables]);

    return(
        <div className="bg-[#6A29A3] ">
            <div className="bg-white rounded-t-3xl">
                <div className="absolute top-27 left-1/2 -translate-x-1/2  w-[88%] flex justify-between bg-white shadow-md p-[19px] rounded-xl">
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18 text-[#6A29A3]">John Williams</p>
                        <p className="inter-m-15 text-[#999999]">Role: <span className="text-black font-medium">Waiter</span></p>
                    </div>
                    <div className="flex flex-col gap-y-[11px]">
                        <p className="inter-b-18">Ground Floor</p>
                        <p className="inter-m-15 text-[#999999]">Orders: <span className="text-[#FF0000] font-medium">25</span></p>
                    </div>
                </div>
                <div className="pt-[81px] px-[24px]">
                    <div className="flex flex-col">
                        <div className="px-[50.5px] flex items-center gap-[20px] justify-center">
                            <div className="flex flex-col items-center">
                                <img src={Green} alt="" />
                                <p className="inter-s-13">Available</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <img src={Purple} alt="" />
                                <p className="inter-s-13">Selected</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <img src={Red} alt="" />
                                <p className="inter-s-13">Occupied</p>
                            </div>
                        </div>
                        <div className="mt-[32px]">
                            <div className="grid grid-cols-2 gap-x-[12px] gap-y-[15px]">
                                {tables.map((t) => (
                                    <div className="" key={t.id}>
                                        <div 
                                        onClick={()=>{
                                            if(t.status === "available"){
                                                toggleStatus(t.id)
                                            }else if(t.status === "selected"){
                                                toggleReset(t.id)
                                            }
                                        }}
                                        className={` inter-s-24 text-center py-[20.75px] rounded-lg ${t.status === "available" ? "border-[#008000] border border-3 text-[#008000]" : t.status === "occupied" ? "bg-[#D84130] text-white" : t.status === "selected" ? "bg-[#6A29A3] text-white" : ""}`}>
                                            {t.name}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-[65px] mb-[30px]">
                            <button 
                            onClick={()=> navigate("/order")}
                            className="inter-b-22 text-white text-center py-[19px] w-full bg-[#6A29A3] rounded-lg">
                                Select Table
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}