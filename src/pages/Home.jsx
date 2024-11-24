import React from 'react'
import Amazon from './../layouts/amazon';
import Flipkart from './../layouts/flipkart';
import Shopify from './../layouts/shopify';


const Home = () => {
  return (
    <div className='homecontainer'>
        {/* Welcome! Catch Where you Left */}
<Amazon/>
<Flipkart/>
<Shopify/>
   

    </div>
  )
}

export default Home