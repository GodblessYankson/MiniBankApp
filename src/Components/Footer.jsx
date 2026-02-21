import React from 'react'
import { logo } from '../assets'
import { FooterLinks } from '../Constant'

const Footer = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-center items-cente gap-2 md:gap-4 px-2 my-10'>
      <div>
        <img src={logo} alt="img" />
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure, iste!</p>
      </div>
      <div className='grid grid-cols-3 gap- '>
        {
          FooterLinks.map((link) => (
            <div key={link.id}>
              <p className='py-2 font-semibold text-xl'>{link.title}</p>
               
               <ul>
                 {
                  link.Links.map((item) => (
                    <li key={item.id} className='tracking-wide font-light'>
                      <a href={item.link}>
                        {item.name}
                      </a>
                    </li>
                  ))
                 }
               </ul>
              

            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Footer
