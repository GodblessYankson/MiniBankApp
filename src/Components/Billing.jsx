import React from 'react'
import { apple, bill, google } from '../assets'
import HeroProp from './HeroProp'

const Billing = () => {
  return (
   /*  <div className='p-2'>
      <div className='grid grid-cols-1  md:grid-cols-2 gap-4'>
        <div className='order-2 md:order-2'>
            <img src={bill} alt="img" className='bill.img' />
        </div>
        <div className='space-y-4 flex flex-col justify-center order-1 md:order-2'>
            <p className='text-4xl font-bold'>Easily Control your billing & invoicing</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime, eum fuga laudantium optio nesciunt perspiciatis adipisci aut quas iusto perferendis.</p>
            <div className='flex items-center gap-4'>
                <img src={apple} alt="apple.img" />
                <img src={google} alt="google.img" />
            </div>
        </div>
      </div>
    </div> */
    <div>
      <HeroProp img={bill} heading="Easily Control your billing & invoicing" content="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime, eum fuga laudantium optio nesciunt perspiciatis adipis ci aut quas iusto perferendis." img1={apple} img2={google}/>
     
    </div>
  )
}

export default Billing
