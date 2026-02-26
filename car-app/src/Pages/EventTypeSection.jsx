import { ArrowRight } from 'lucide-react'
import products from '../components/Products'
import CarCard from '../components/CarCard'

const EventTypeSection = () => {
  return (
    <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto mb-24">
          
          
            {/* title */}
    <div className="mb-20 flex justify-between items-end">


    {/* text */}
    <div className="">
    <h2 className="text-4xl md:text-5xl max-w-2xl from-zinc-50 flex gap-6 items-center
              bg-zinc-800/70 py-2 px-1 text-transparent bg-gradient-to-tr 
              bg-clip-text from-zinc-300 to-zinc-700 ">
    Perfect Ride for Every Occasion
   </h2>
    <p className="text-white max-w-md">
        Find the ideal car for your business needs , family adventures, or special moments.
    </p>
    </div>


{/* button */}
    <button className="  bg-blue-300 text-zinc-800 flex px-5 py-3 rounded-full cursore-pointer hover:bg-transparent border border-transparent hover:border-zinc-100 transition-all duration-200 ease-out hover:text-zinc-200 clash-display h-fit lg:centered-row gap-2">
    See All <ArrowRight className='w-8 text-sm'/>
    </button>
    </div>


{/* grid */}
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
        {/* carcards */}
    {
        products.map((event,index)=>(
            <CarCard key={index}{...event}/>
        ))
    }
</div>


        </div>
    </section>
  )
}

export default EventTypeSection
