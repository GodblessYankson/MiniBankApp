import React from 'react'
import TrialProp from './TrialProp'
import { robot } from '../assets'

const TrialShow = () => {
  return (
    <div>
      <TrialProp name="I have succesfully passed a prop" img={robot} />
    </div>
  )
}

export default TrialShow
