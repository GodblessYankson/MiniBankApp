import React from 'react'
import "./assets/index"
import Navbar from './Components/Navbar'
import Herosection from './Components/Herosection'
import UsersNumber from './Components/UsersNumber'
import Bussiness from './Components/Bussiness'
import Billing from './Components/Billing'
import TrialShow from './Components/TrialShow'
import SecondPropShow from './Components/SecondPropShow'
import CardDeal from './Components/CardDeal'
import Testimonialls from './Components/Testimonialls'
import TestimonialDown from './Components/TestimonialDown'
import FooterTop from './Components/FooterTop'
import Footer from './Components/Footer'
import FooterDown from './Components/FooterDown'

const App = () => {
  return (
    <div className='bg-[#1a1a1a] text-white w-full '>
        <div className='max-w-[1040px] mx-auto '>
          
            <Navbar />
          <div>
            <Herosection />
            <UsersNumber />
            <Bussiness />
            <Billing />
            <CardDeal />
            <Testimonialls />
            <TestimonialDown />
            <FooterTop />
            <Footer />
            <FooterDown />
            
          
          </div>
        </div>
    </div>
  )
}

export default App
