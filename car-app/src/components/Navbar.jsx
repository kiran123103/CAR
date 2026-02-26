import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Gauge,Menu, User } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
    const [isScrolled,setIsScrolled]= useState(false)
    const[isOpen,setisOpen]= useState(false)


// scroll effect

useEffect(()=>{
    const handleScroll =()=>{
        setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return()=> window.removeEventListener("scroll", handleScroll)
},[]) 


// navlinks
const navLinks = [
    {
        name:"Home",
        path:"/"
    },
    {
        name:"Fleet",
        path:"/Fleet"
    },
    {
        name:"About Us",
        path:"/about"
    }
]




  return (
    <header className={`fixed cursor-pointer top-3.5 left-1/2 -translate-x-1/2 z-90 transition-all duration-300 rounded-full ${
        isScrolled ? "h-14 bg-zinc-900/50 bakdrop-blur-xl border border-white/10 scale-95 w-[90%] max-w-3xl":"bg-zinc-200 w-[95%] max-w-4xl"
    }`}>
      <div className='mx-auto h-full px-6 py-5 text-black'>
        <nav className='centered-row justify-between h-full flex items-center'>
      <NavLink to="/" className="flex items-center gap-2 text-xl font-bold">
        <Gauge className={`h-8 w-8 ${
            isScrolled ? "text-zinc-100" : "text-zinc-700/60"
        }`}/>
        <p className={`tracking-tighter cursore-pointer text-xl clash-display font-medium ${
              isScrolled ? "text-zinc-200" : "text-zinc-700"
        }`}> DriveWell <sup className='text-xs ml-1'>TM</sup></p>
       
      </NavLink>

      <div className={`md:flex gap-6 hidden ${   isScrolled ? "text-white" : "text-black"}`}
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/fleet">Fleet</NavLink>  
        <NavLink to="/about">About</NavLink>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-black text-white px-4 py-2 border-1 border-white rounded-full">
          Rent Today
        </button>
        <div className='flex items-center '>
            <User className="bg-black text-white  rounded-full" /></div>


   
      </div>


     {/* mobile-nav */}
<div className='md:hidden p-1 rounded-md'>
<button className='md:hidden text-white hover:text-zinc-400 transition-color' onClick={()=> setisOpen(!isOpen)}></button>

{
    isOpen ? <X size ={34}/> : <Menu size ={40}
className={`${isScrolled ? "text-zinc-200" :"text-zinc-800"} 
 mt-2`}/>
}

</div>

</nav>
      </div>
    </header>
  )
}

export default Navbar
