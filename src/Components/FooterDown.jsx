import React from 'react'
import { facebook, instagram, linkedin, twitter } from '../assets'
import { FooterIcon } from '../Constant'

const FooterDown = () => {
  return (
    <div className='border-t-2 border-gray-500 py-3 px-2 flex justify-between items-center'>
      <div>
        <p className='text-xl font-semibold tracking-wide'>Terms and conditions applied </p>
      </div>
      <ul className='grid grid-cols-4 gap-4'>
        {
            FooterIcon.map((item,index) => (
                <li key={item.id} className=''>
                <a href={item.link}>
                    <img src={item.icon} alt="img" />
                </a>
            </li>
            ))
        }
      </ul>
    </div>
  )
}

export default FooterDown
