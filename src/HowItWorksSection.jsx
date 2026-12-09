import { TickIcon } from "./assets/tick"
import { TimerIcon } from "./assets/timerIcon"

function HowItWorks (params) {
    // JS CODE
    return (

        <div className="w-full h-[130vh] bg-gray-200 translate-y-[50px] ">

            <div className=" w-full h-[40%] bg-gray-300 text-center flex items-center flex-col ">

                <button className="w-[125px] h-[32px] border-[1.5px] translate-y-[20px] text-emerald-500 font-medium bg-emerald-100 border-emerald-200 flex justify-center items-center text-[12px] gap-x-[7px] rounded-[15px] "><div className="w-[6px] h-[6px] bg-emerald-500 rounded-[50%] "></div> Simple Process</button>

                <h1 className=" text-[45px] font-medium translate-y-[20px] ">Get Started in <br/> <span className="text-emerald-500">Three Easy Steps</span></h1>

                <p className=" translate-y-[35px] ">From Sign-up to AI-powered insights in less than 5 minutes. No technical expertise required.</p>

            </div>

            <div className=" w-full h-[55%] bg-gray-200 flex justify-center items-center gap-x-[35px] ">
 
                
                <div className=" w-[300px] h-[300px] relative border flex justify-center items-center flex-col rounded-[15px] ">
                    <div className="w-[40px] h-[40px] bg-emerald-500 rounded-[50%] leading-none flex justify-center items-center absolute -top-[20px] -left-[-30px] "><span className="relative -top-[2px]">1</span></div>
                    <div className=" w-[250px] h-[260px] translate-x-[6px] translate-y-[10px] flex flex-col gap-y-[10px]  ">
                    <h1 className=" text-[20px] font-semibold ">Sign Up and Connect</h1>
                    <p className=" whitespace-normal text-[15px] ">Create your Account in 60 seconds. Connect your existing tools and data sources with one-click integrations. No coding required.</p>
                    <div className=" w-full h-[80px] flex flex-col gap-y-[10px] ">
                        <div className=" w-full h-[20px]  text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Email or SSO login</span></div>
                        <div className=" w-full h-[20px]  text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>500+ pre-built integrations</span></div>
                        <div className=" w-full h-[20px]  text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Secure data encryption</span></div>
                    </div>
                    <div className="w-[100px] h-[25px] bg-emerald-100 flex justify-center text-[10px] gap-x-[4px] items-center border border-emerald-300 rounded-[15px] "><TimerIcon /><span>~60 seconds</span></div>
                    </div>
                </div>

                <div className=" w-[300px] h-[300px] relative border flex justify-center items-center flex-col rounded-[15px] ">
                    <div className="w-[40px] h-[40px] bg-emerald-500 rounded-[50%] leading-none flex justify-center items-center absolute -top-[20px] -left-[-30px]  "><span className="relative -top-[2px]">2</span></div>
                    <div className="  w-[250px] h-[260px] translate-x-[6px] translate-y-[10px] flex flex-col gap-y-[10px] ">
                    <h1 className=" text-[20px] font-semibold ">Configure and Customize</h1>
                    <p className=" whitespace-normal text-[15px] ">Choose from pre-built templates or customize workflows to match your needs. Our AI assistant guides you through setup.</p>
                    <div className=" w-full h-[80px] flex flex-col gap-y-[10px] ">
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Drag-and-drop builder</span></div>
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Industry-specific templates</span></div>
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Smart recommendations</span></div>
                    </div>
                    <div className="w-[100px] h-[25px] bg-emerald-100 flex justify-center text-[10px] gap-x-[4px] items-center border border-emerald-300 rounded-[15px] "><TimerIcon /><span>~2 minutes</span></div>
                    </div>
                </div>

                <div className=" w-[300px] h-[300px] relative border flex justify-center items-center flex-col rounded-[15px] ">
                    <div className="w-[40px] h-[40px] bg-emerald-500 rounded-[50%] leading-none flex justify-center items-center absolute -top-[20px] -left-[-30px]  "><span className="relative -top-[2px]">3</span></div>
                    <div className="  w-[250px] h-[260px] translate-x-[6px] translate-y-[10px] flex flex-col gap-y-[10px] ">
                    <h1 className=" text-[20px] font-semibold ">Launch & Scale</h1>
                    <p className=" whitespace-normal text-[15px] ">Activate your AI workflows and start seeing results immediately. Sccale effortlessly as your needs grow with our AI assistant.</p>
                    <div className=" w-full h-[80px] flex flex-col gap-y-[10px] ">
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Instant deployment</span></div>
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Real-time monitoring</span></div>
                        <div className=" w-full h-[20px] text-[15px] flex items-center gap-x-[10px] "><TickIcon /><span>Auto-scaling infrastructure</span></div>
                    </div>
                    <div className="w-[100px] h-[25px] bg-emerald-100 flex justify-center text-[10px] gap-x-[4px] items-center border border-emerald-300 rounded-[15px] "><TimerIcon /><span>~1 minute</span></div>
                    </div>
                </div>

            </div>

        </div>

    )
    
}

export default HowItWorks