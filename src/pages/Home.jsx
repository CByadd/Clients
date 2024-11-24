import React from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>Welcome! Catch Where you Left
        <Link to="/amazon"><button>Amazon</button></Link>
        <Link to="/flipkart"><button>FLipkart</button></Link>
        <Link to="/shopify"><button>Shopify</button></Link>
   

    </div>
  )
}

export default Home