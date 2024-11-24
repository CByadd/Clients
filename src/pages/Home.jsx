import React from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className='homecontainer'>
        Welcome! Catch Where you Left
        <span>
        <Link to="/amazon"><button>Amazon</button></Link>
        <Link to="/flipkart"><button>FLipkart</button></Link>
        <Link to="/shopify"><button>Shopify</button></Link>
        </span>
   

    </div>
  )
}

export default Home