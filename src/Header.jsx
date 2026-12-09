import { SparklesIcon } from "../../../../../Downloads/sparkles-edited";
import { DownArrowIcon } from "../../../../../Downloads/down-arrow-edited (1)";

function Header (params) {
    // JS CODE
  return (
    <nav className="w-full h-[80px] flex justify-center items-center none absolute">

    <div className="w-4/5 h-[60px] border-[0.5px] fixed z-10 backdrop-blur-[20px] bg-white/20 border-gray-400 flex justify-between rounded-[10px] ">
      <div className="w-[200px] flex justify-center items-center gap-x-[10px] ">
        <SparklesIcon />
        <h1 className="text-[18px]">StoreSpark AI</h1>
      </div>

      <div className="w-[400px] flex justify-center items-center gap-x-[30px] text-[14px] ">
        <a className="cursor-pointer ">Home</a>
        <a className="flex items-center gap-x-[3px] cursor-pointer ">Features<DownArrowIcon className="translate-y-[3px] " /></a>
        <a className="cursor-pointer ">How It Works</a>
        <a className="cursor-pointer ">Pricing</a>
      </div>

      <div className="w-[190px] flex justify-center items-center gap-x-[20px] text-[14px] ">
        <a className=" font-medium text-blue-500 cursor-pointer ">Sign In</a>
        <button className="w-[90px] h-[30px] flex justify-center items-center cursor-pointer
        bg-gradient-to-r from-emerald-600 to-blue-500 text-white px-6 py-3 rounded-lg hover:from-blue-500 hover:to-emerald-600 text-white px-8 py-3 rounded-lg transition-all duration-600 ">
        <a>Get Started</a>
        </button>
      </div>
    </div>

    </nav>
  );
}

export default Header


