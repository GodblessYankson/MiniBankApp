import React from 'react'
import { discount, robot } from '../assets'
import RoundButton from './RoundButton'

const Herosection = () => {
  return (
    <section id='Hero' className='mt-10 px-2'>
      <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
            <div className=''>
                <div className='flex items-center justify-start gap-2 bg-blue-400 sm:max-w-[400px] px-3 py-2 rounded-2xl  '>
                    <img src={discount} alt="img" className='w-[40px] h-[40px]' />
                    <p className='text-xl font-light tracking-wider '>Discount for <span>1 Months </span>Account</p>
                </div>
                <div className='mt-10'>
                    <div className='flex justify-start items-center sm:gap-10'>
                       <div className='text-2xl sm:text-5xl space-y-5 font-semibold'>
                        <p>The Next</p>
                        <p className='text-blue-400'>Generation</p>
                        <p className='sm:hidden block'>Payment Method</p>
                       </div>
                    <div className=''>
                        <RoundButton />
                    </div>
                    </div>
                      <h2 className='text-5xl tracking-wide  font-semibold hidden sm:block'>Payment Method</h2>  
                </div>
                <div className=' text-xl tracking-wider mt-10'>
                    <p className='font-light'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas esse, quod soluta cupiditate aspernatur distinctio earum architecto, a ab omnis tempore perspiciatis.  </p>
                </div>
            </div>
            <div className=''>
                <img src={robot} alt="" className='w-full md:[450px]' />
            </div>
      </div>
    </section>
  )
}

export default Herosection
