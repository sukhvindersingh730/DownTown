import React from 'react'
import HomeSlider from '../component/HomeSlider'
import Shop_by_category from '../component/Shop_by_category'
import Featured_products from '../component/Featured_products'
import Dot_banner from '../component/Dot_banner'
import About from '../component/About'
import Offer_text from '../component/Offer_text'
import Deal_of_the_days from '../component/Deal_of_the_days'
import Blog from '../component/Blog'

const HomePage = () => {
  return (
    <div>
          <HomeSlider/>
    <Shop_by_category/>
    <Featured_products/>
    <Dot_banner/>
    <About/>
<Deal_of_the_days/>
<Blog/>
    </div>
  )
}

export default HomePage

