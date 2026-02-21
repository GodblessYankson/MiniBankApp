import React, { useState } from 'react'
import HeroProp from './HeroProp'
import { card } from '../assets'

const CardDeal = () => {
    const [showBtn, setshowBtn] = useState(true)
    
  return (
    <div>
      <HeroProp img={card} heading="Find a better card deal in a few easy steps" content="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime, eum fuga laudantium optio nesciunt perspiciatis adipis ci aut quas iusto perferendis."  button="Get Started"/>
    </div>
  )
}

export default CardDeal
