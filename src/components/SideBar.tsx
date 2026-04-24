import { MoonIcon, SunIcon } from "lucide-react";

interface SideBarProps {
    theme: string;
    onToggleTheme: () => void;
}


export default function SideBar({ theme, onToggleTheme }: SideBarProps) {
    return (
        <aside className="fixed top-0 left-0 w-full h-[72px] md:h-[80px] lg:w-[103px] lg:h-screen bg-[#373b53] lg:rounded-r-[20px] flex lg:flex-col justify-between items-center z-[100]">
            <div className="relative w-[72px] h-[72px] md:w-[80px] md:h-[80px] lg:w-full lg:h-[103px] bg-[#7c5dfa] rounded-r-[20px] flex items-center justify-center overflow-hidden group cursor-pointer active:scale-95 transition-transform">
                <div className="absolute bottom-0 w-full h-1/2 bg-[#9277ff] rounded-tl-[20px] transition-all group-hover:h-full"></div>
                <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full [clip-path:polygon(0%_0%,40%_0%,50%_50%,70%_0%,100%_0%,100%_100%,0%_100%)]"></div>
                </div>
            </div>

            <div className="flex lg:flex-col items-center h-full lg:h-auto lg:w-full">
                <button 
                    onClick={onToggleTheme} 
                    className="p-6 md:p-8 lg:p-0 lg:mb-8 text-[#7e88c3] hover:text-[#dfe3fa] transition-colors active:scale-90"
                >
                    {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} className="text-[#858bb2]" />}
                </button>

                <div className="w-px h-full lg:w-full lg:h-px bg-[#494e6e]"></div>

                <div className="p-6 md:p-8 lg:p-8">
                    <img
                        src="https://engramarkin.vercel.app/correctdp.png"
                        alt="dp"
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-transparent hover:border-[#7c5dfa] cursor-pointer transition-all active:scale-95"
                    />
                </div>
            </div>
        </aside>
    );
}