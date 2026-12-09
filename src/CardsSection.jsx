import documentwriting from './assets/documentwriting.png'
import seo from './assets/seo.png'
import megaphone from './assets/megaphone.png' 

function CardsSection (params) {
    // JS CODE
    return (

        <div className=" w-full h-[120vh] bg-gray-200 ">

            <div className="w-full h-[30%] z-10 backdrop-blur-[20px] bg-gray-300 text-[35px] flex justify-center items-center flex-col font-medium gap-y-[10px] ">
                <h1>Everything You Need to Create Better Product Content</h1>
                <p className="text-[16px] text-center text-blue-500">Powerful AI tools designed to help you create compelling product descriptions,<br/> optimize titles, and generate marketing content effortlessly.</p>
            </div>
            <div className="w-full h-[70%] bg-gray-200 flex justify-center items-center gap-x-[35px] ">

                <div className="w-[320px] h-[400px] border-[0.5px] rounded-[15px] ">
                    <img className=' w-full h-[60%] object-cover  ' src={documentwriting} alt="" />
                    <h1 className='text-[25px] text-center '>AI Product Descriptions</h1>
                    <p className=' text-center '>Generate engaging product descriptions.</p>
                </div>
                <div className="w-[320px] h-[400px] border-[0.5px] rounded-[15px] ">
                    <img className='w-full h-[60%] object-cover ' src={seo} alt="" />
                    <h1 className='text-[25px] text-center '>SEO Title Generator</h1>
                    <p className=' text-center '>Create search-friendly product titles.</p>
                </div>
                <div className="w-[320px] h-[400px] border-[0.5px] rounded-[15px] ">
                    <img className='w-full h-[60%] object-cover ' src={megaphone} alt="" />
                    <h1 className='text-[25px] text-center '>Marketing Content</h1>
                    <p className=' text-center '>Create attractive promotional content.</p>
                </div>

            </div>

        </div>

    )

}

export default CardsSection 