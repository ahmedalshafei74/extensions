import logo from "./assets/Vector.png"
import sett from "./assets/Helal.png"

export default function Header() {
    return (
        <div className="flex justify-center w-full pt-[40px] pb-16 px-[135px]">
            <header className="container flex justify-between bg-white max-w-[1170px] h-[74px] rounded-2xl items-center px-4 ">
                <div className="flex gap-1 items-center ">
                    <img src={logo} className="max-w-[40px]" />
                    <h3 className="font-semibold text-2xl leading-[130%] tracking-[-0.5px] text-center text-[#091540]">Extensions</h3>
                </div>
                <div className="w-[50px] h-[50px] bg-[#EEEEEE] flex justify-center items-center">
                    <img src={sett}/>
                </div>

            </header>

        </div>
    )
}