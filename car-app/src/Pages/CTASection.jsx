import React, { useState } from 'react'
import BookNowButton from '../components/BookNowButton'
import togglerBtns from "../components/TogglerBtns";
const CTASection = () => {

const [activeIndex, setActiveIndex]= useState(0);
  return (
    <>
    {/* SECTION TOGGLERS */}
    <div className="w-full h-[200px] bg-zinc-950 flex overflow-x-scroll lg:overflow-clip snap-x snap-mandatory">
{
    togglerBtns.map((item, index)=>(
        
        <div
         onClick={()=> setActiveIndex(index)}
        key={index} className={`min-w-full center-item md:min-w-1/2 lg:min-w-1/4 h-full ${
            activeIndex === index ? "bg-zinc-200 text-zinc-700" : "bg-zinc-950"
        } cursor-pointer hover:bg-zinc-800 transition-all duration-300 ease-out py-10 px-8`}>

        <div className="centered-row min-w-full  flex justify-center gap-4 text-lg">
         {/* icon */}

           {item.icon}


          {/* text */}

           <p className="leading-5">
            {item.name}
           </p>

            </div>
                    </div>
                ))
}
            </div>


{/* CTA SECTION */}

        <section className="section-padding bg-gradient-to-b from-zinc-700/70 to-zinc-900 py-32 relative overflow-hidden ">
            {/* bg image or 3d scene */}

        <div className="absolute inset-0 bg-transparent overflow-hidden">
            {/* 3d canvas container */}
        <div className="absolute hidden lg:block bg-transparent inset-0">
            {/* 3d canvas component*/}
            {/* <ModelViewer/> */}
        </div>
        {/* decore:side overlays */}
        <div className="absolute h-full w-20 md:w-40 lg:w-80 lg:pointer-events-none bg-fradient-to-r from-zinc-950 to-transparent"></div>
        <div className="absolute right-0 h-full w-20 md:w-40 lg:w-80 lg:pointer-events-none bg-fradient-to-l from-zinc-950 to-transparent"></div>

        </div>

{/* section text overlay */}
    <div className="max-w-7xl mx-auto relative z-10 flex justify-between pointer-events-none">
        {/* text */}
        <div className="">
            <h2 className="max-w-2xl pointer-events-none text-7xl md:text-5xl flex items-center gap-2 
                bg-zinc-800/70 py-2 px-1 text-white font-bold "> View closely your perfect ride in 3D.</h2>
    <p className="text-grey-300 max-w-md pointer-events-none mb-8">
        Browser our extensive fleet in 3D, book with ease, and embart on your unforgettable journey.
    </p>
    <BookNowButton type={2}/>
        </div>
    


    {/* discount banner */}

<div className="hidden lg:block w-50 h-40 bg-blue-400/80 text-zinc-200 p-6 px-8">
    <div className="col">
        <p className="text-7xl font-bold text-white  ">50%</p>
        <p className="text-xl text-white font-semibold leading-tight ">For Everyone brand cars</p>
    </div>
</div>

</div>
</section>
   </>
  )
};

export default CTASection
