import React, { useState } from 'react'
import TrialProp from './TrialProp'
import { bill } from '../assets'

const SecondPropShow = () => {
    const [Text, setText] = useState(false)
    
  return (
    <div>
        <button onClick={() => setText(prev => !prev)} className='border px-2 py-1 rounded-xl'>Change state</button>
        <TrialProp name="I am passing my second prop" img={bill} studentState={Text ? "I am a student" : "I am not a student"}/>
      
    </div>
  )
}

export default SecondPropShow
