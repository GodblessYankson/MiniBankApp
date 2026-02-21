import React from 'react'
import { useState } from 'react'

const TrialProp = (props) => {
    

  return (
    <div>
      <p>{props.name}</p>
      <img src={props.img} alt="img" />
      <p>{props.studentState}</p>
    </div>
  )
}

export default TrialProp
