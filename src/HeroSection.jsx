import StoreSparkAI from './assets/StoreSparkAI.png'

function HeroSection (params) {
    // JS CODE
    return (

        <div className='w-full h-[200vh] bg-gray-200 '>

        <div className="w-full h-[45%]  flex justify-center items-center flex-col text-center gap-y-[15px] ">

            <h1 className=" text-[45px] font-medium translate-y-[20px] ">Your Products. Better Words.<br/> More Possibilities.</h1>

            <p className=" text-[20px] translate-y-[20px]">Create compelling product descriptions, SEO-friendly titles,<br/> and marketing content with the power of AI. Make your products stand out <br/> and give your online store the content it deserves.</p>

            <div className="w-[300px] h-[50px] flex justify-center items-center gap-x-[20px] translate-y-[20px] ">

                <button className=" w-[130px] h-[30px] text-[12px] rounded-[20px] shadow-[0_13px_30px] cursor-pointer bg-emerald-500 ">Get Started For Free</button>
                <button className=" w-[95px] h-[30px] border text-[12px] rounded-[20px] shadow-[0_13px_30px] cursor-pointer  ">Book a demo</button>

            </div>

        </div>

        <div className="w-full h-[50%] flex justify-center items-end ">

            <img src={StoreSparkAI} alt="" className='w-[780px] h-[480px] rounded-[20px_20px_20px_20px] ' />

        </div>

        </div>

    )
    
}

export default HeroSection