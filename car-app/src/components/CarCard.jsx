import React from 'react'
import BookNowButton from './BookNowButton'

const CarCard = ({image,name}) => {
  return (
    <div style=
    {{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
    }}
       className='h-[400px] lg:h-[380px] rounded cursor-pointer flex flex-col justify-between
        hover:-translate-y-1 transition-all duration-300 ease-in-out'>
      {/* text */}
      <div className="bg-gradient-to-b w-full from-zinc-950 to-transparent p-7">
            <h2 className="text-3xl md:text-5xl flex items-center gap-2 
                  bg-zinc-800/70 py-2 px-1 text-transparent bg-gradient-to-tr 
                  bg-clip-text from-zinc-300 to-zinc-700">
                {name}
            </h2>
      </div>
      
      {/* btns */}
      <div className="bottom-0 flex  bg-gradient-to-t w-full from-zinc-950 to-transparent centered-row justify-between p-7">
        
        {/* price per day */}
        <p className="text-lg mt-2">
            $150/day
        </p>

        {/* book button */}
          <BookNowButton/>

      </div>
    </div>
  )
}

export default CarCard
