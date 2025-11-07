    import { Link, useNavigate } from "react-router-dom";
    import Back from "../assets/back.svg";
    import Logo from "../assets/Logo.svg";
    import Setting from "../assets/setting.svg";

    export default function Navbar(){
        const navigate = useNavigate();
        return(
            <div className="bg-[#6A29A3] pb-[89px]">
                <div className="pt-[48px] bg-[#6A29A3] px-[24px]">
                    <div className="flex justify-between items-center">
                        <button
                            onClick={()=> navigate(-1)}
                        >
                            <img src={Back} alt="" />
                        </button>
                        <Link to="/" >
                            <img src={Logo} alt="" className="scale-100" />
                        </Link>
                        <img src={Setting} alt="" />
                    </div>
                </div>
            </div>  
        );
    }