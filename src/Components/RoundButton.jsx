import React from 'react'
import { arrowUp } from '../assets'

const RoundButton = () => {
  return (
    <div>
        <div className='border w-[140px] h-[140px] rounded-full flex flex-col items-center justify-center'>
            <div className='flex gap-2 items-center justify-center'>
                <p className='tracking-wide font-light text-xl'>Get</p>
                <img src={arrowUp} alt="img"className='w-[25px] h-[25px]' />
            </div>
            <p className='tracking-wide font-light text-xl'>Statrted</p>
        </div>
    </div>
  )
}

export default RoundButton
