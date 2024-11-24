import { useState } from 'react'

import './App.css'
import Amazon from './layouts/amazon'
import Flipkart from './layouts/flipkart';
import Shopify from './layouts/shopify'
import Home from './pages/Home';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <Home/>
    </>
  )
}

export default App
