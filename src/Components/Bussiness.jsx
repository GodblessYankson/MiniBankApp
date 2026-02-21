import React, { useState } from 'react'
import Button from './Button'
import { bussinessCards } from '../Constant'

const Bussiness = () => {
    const [HoverColor, setHoverColor] = useState()
    useState
 
  return (
    <div className=''>
        <div className='grid grid-col-1 md:grid-cols-2 py-6'>
            <div className='space-y-7'>
                <p className='text-2xl md:text-4xl font-semibold'>You do the bussiness,<br className='hidden md:block'/>
                 we'll handle the money.</p>
                <p className='text-xl tracking-wide'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur harum aliquam sint ullam non debitis, quaerat perferendis? Illum, perferendis voluptatem!</p>
                <Button />
            </div>
            <div className='mt-5 md:mt-0' >
                {
                    bussinessCards.map((card, index) => (
                        <div key={card.id} className={`flex items-center gap-4 mb-2 transition-all duration-300 ease-in-out ${index === 0 ? 'hover:bg-[#007bff]' :  index === 1 ? 'hover:bg-[#42c9d7]' : index === 2 ? 'hover:bg-[#0d979e]' : 'bg-[#1a1a1a]' } p-5 rounded-lg cursor-pointer`}  >
                            <img src={card.icon} alt="img" className='' />
                            <div className='flex flex-col space-y-1'>
                                <p className='font-semibold text-'>{card.title}</p>
                                <p className='tracking-wider font-light text-md'>{card.content}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default Bussiness
