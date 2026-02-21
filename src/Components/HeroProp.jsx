import React, { useState } from 'react'
import Button from './Button'

const HeroProp = (props, showBtn) => {
  
  
  return (
    <div className='p-2 my-10'>
      <div className='grid grid-cols-1  md:grid-cols-2 gap-4'>
        <div className='order-2 md:order-2'>
            <img src={props.img} alt="img" />
        </div>
        <div className='space-y-4 flex flex-col justify-center order-1 md:order-2'>
            <p className='text-4xl font-bold'>{props.heading}</p>
            <p>{props.content}</p>
            <div className='flex items-center gap-4'>
                <div className={`bg-blue-400 py-2 text-[#1a1a1a] text-xl font-semibold w-full sm:max-w-[150px] mx-auto md:mx-0  justify-center items-center rounded-md ${props.button ? 'flex' : 'hidden'}`}>
                    <button>{props.button}</button>
                </div>
                    <img src={props.img1} alt="" />
                    <img src={props.img2} alt="" />
            </div>
        </div>
      </div>
    </div>
  )
}

export default HeroProp
