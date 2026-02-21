import React from 'react'
import { TestDown } from '../Constant'

const TestimonialDown = () => {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 my-20 px-2'>
       {
        TestDown.map((item, index) => (
            <div key={item.id} className='flex justify-center items-center'>
                <img src={item.icon} alt="img" className='w-[180px] ' />
            </div>
        ))
       }
    </div>
  )
}

export default TestimonialDown
