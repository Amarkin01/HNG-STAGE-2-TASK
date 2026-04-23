import { MoonIcon, SunIcon } from "lucide-react";

interface SideBarProps {
    theme: string;
    onToggleTheme: () => void;
}


export default function SideBar({ theme, onToggleTheme }: SideBarProps) {
    return (
        <aside className="fixed w-full h-20 w-full lg:left:64 left-0 top-0 bottom-0 lg:h-screen sticky lg:top-0 lg:w-20 bg-[#373b53] rounded-r-[20px] lg:flex lg:flex-col lg:justify-between z-100 lg:z-100 flex flex-row justify-between">


            <div className="relative w-20 h-20 bg-[#7c5dfa] rounded-r-[20px] flex items-center justify-center overflow-hidden">

                <div className="absolute bottom-0 w-full h-1/2 bg-[#9277ff] rounded-tl-[20px]"></div>


                <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-full [clip-path:polygon(0%_0%,40%_0%,50%_50%,70%_0%,100%_0%,100%_100%,0%_100%)]"></div>
                </div>
            </div>


            <div className="lg:flex lg:flex-col flex flex-row items-center">

                <button onClick={onToggleTheme} className="p-4">
                    {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>

                <div className="w-full h-px bg-[#494e6e] mr-6  lg:mb-6"></div>


                <div className="mb-6">
                    <img
                        src="https://engramarkin.vercel.app/correctdp.png"
                        alt="dp"
                        className="w-10 h-10 rounded-full border-2 border-transparent hover:border-[#7c5dfa] cursor-pointer"
                    />
                </div>
            </div>
        </aside>
    );
}