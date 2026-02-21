import React from 'react'
import { userNumb } from '../Constant'

const UsersNumber = () => {
  return (
    <div className={`flex flex-wrap gap-2 items-center md:grid md:grid-cols-3 px-2 my-10`}>
        {
            userNumb.map((item, index) => (
                <div key={item.id} className={`${index === 0 ? 'order-1' : 'order-1'} ${index === 1 ? 'order-3' : 'md:order-2'} ${index === 2 ? 'order-2' : 'md:order-3'} flex items-center justify-center `}>
                    <p className='text-md sm:text-2xl md:text-4xl font-bold'>{item.Numb}</p>
                    <p>{item.title}</p>
                </div>
            ))
        }
    </div>

  )
}

export default UsersNumber
