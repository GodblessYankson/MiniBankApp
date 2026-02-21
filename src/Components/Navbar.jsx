import React, { useState } from 'react'
import { navLinks } from '../Constant'
import { menu,logo, close } from '../assets'

const Navbar = () => {
    const [Toggle, setToggle] = useState(false)

  return (
    <div>
      <div className='flex justify-between items-center'>
        <div>
            <img src={logo} alt="logo" className='w-[130px] h-[100px]' />
        </div>
       <div className='hidden md:flex'>
         <ul className={`list-none flex items-center justify-center `}>
            {
                navLinks.map((navlink, index) => (
                    <li key={navlink.id} className={`text-xl font-medium tracking-wider ${index === navlink.lenght - 1 ? 'mr-0' : 'mr-10'}`}>
                            <a href={navlink.link}>{navlink.title}</a>
                    </li>
                ))
            }
        </ul>
       </div>
       
      <div className='block md:hidden mx-4 '>
        <img src={`${Toggle ? close : menu}`} alt="img" onClick={() => {setToggle(!Toggle)}} className='w-[25px] w--[25px]' />
         <div className={`${Toggle ? 'flex' : 'hidden'}  flex-col  absolute right-0 mx-2 z-20 top-25 bg-gradient-l-to-r rounded-xl bg-[#1a1a1a] px-10 py-10`}>
            <ul className={`list-none flex flex-col items-center justify-center`}>
                {
                    navLinks.map((navlink, index) => (
                        <li key={navlink.id} className={`${index === navlink.lenght - 1 ? 'mb-0' : 'mb-5'}`}>
                            <a href={navlink.id}>{navlink.title}</a>
                        </li>
                    ))
                }
            </ul>
       </div>
      </div>
      </div>
    </div>
  )
}

export default Navbar
