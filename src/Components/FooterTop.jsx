import React from 'react'
import Button from './Button'

const FooterTop = () => {
  return (
    <div className='flex  gap-2 flex-col sm:flex-row justify-between sm:items-center bg-gradient-to-r from-[#34333c] to-[#14141d] px-2 sm:px-6 py-10 rounded-2xl ' >
      <div className='flex flex-col justify-center'>
        <p className='font-bold text-3xl tracking-wider'>Let's try our service now!</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae debitis officiis, et earum necessitatibus molestias!</p>
      </div>
      <div>
        <Button />
      </div>
    </div>
  )
}

export default FooterTop
