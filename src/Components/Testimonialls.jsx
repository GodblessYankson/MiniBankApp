import React from 'react'
import { Testimonial } from '../Constant'
import { quotes } from '../assets'

const Testimonialls = () => {
  return (
    <div>
      <div>
        <div className='grid grid-col-1 sm:grid-cols-2 my-20'> 
            <p className='text-3xl tracking-wide max-w-[600px] mx-auto'>What people are<br className='hidden sm:block' /> saying about us</p>
            <p className='text-md tracking '>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Saepe, quos?
                Lorem ipsum, dolor sit amet 
            </p>
        </div>
        <div className='grid col-span-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
            {
                Testimonial.map((item, index) => (
                    <div key={item.id} className='space-y-8 py-10  outline-none rounded-xl shadow-2xl hover:transition-all hover:scale-105 hover:bg-gradient-to-r from-[#34333c] to-[#14141d] ease-in-out px-3'>
                        <img src={quotes} alt="img" className='w-[40px] h-[40px]' />
                        <p className='text-xl font-light tracking-wide'>{item.content}</p>
                        <div className='flex items-center gap-4'>
                            <img src={item.pic} alt="img" className='w-[40px]' />
                            <div className='flex flex-col justify-center '>
                                <p className='font-semibold text-xl '>{item.name}</p>
                                <p className='font-light text-md'>{item.title}</p>
                            </div>
                            
                        </div>
                    </div>
  ))
            }
        </div>
      </div>
    </div>
  )
}

export default Testimonialls
