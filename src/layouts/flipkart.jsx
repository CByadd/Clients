import React from 'react'
import Productbox from '../components/productbox'
import Orderbox from '../components/orderbox';
import { GoHomeFill } from "react-icons/go";
// import productData from  './../json/product.json';
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';

const productData = {
    id: "6741d63ff33c3e37ade77c39",
    inventory: 60,
    seller_id: "S123456788",
    name: "Portable Projector",
    description: "Compact projector for home and outdoor use.",
    category: "Electronics",
    price: 499.99,
    currency: "USD",
    images: [
      {
        image_url: "https://m.media-Flipkart.com/images/I/51CnRBSVnrL.jpg",
        alt_text: "Portable Projector image 1",
        dimensions: {
          width: 1024,
          height: 768,
        },
        id: "6741d63ff33c3e37ade77c40",
      },
    ],
    attributes: {
      brand: "VisionMax",
      resolution: "1080p Full HD",
      features: ["Wi-Fi", "HDMI", "Built-in Speaker"],
    },
    tags: ["electronics", "projector", "portable"],
    weight: {
      value: 1.5,
      unit: "kg",
    },
    dimensions: {
      length: 20,
      width: 15,
      height: 10,
      unit: "cm",
    },
    sku: "SKU123465",
    barcode: "0123456789132",
    condition: "new",
    fulfillment_type: "MFN",
    status: "active",
    stock_tracking_enabled: true,
    product_ids: [],
    createdAt: "2024-11-24T12:32:15.812Z",
    updatedAt: "2024-11-24T12:32:15.812Z",
    version: 0,
  };
  
  const orderData = {
    id: "674178f56f4f4917a6af1613",
    store_id: "63d08dbf020d7e16b2b2f716",
    product_id: "63d08dbf020d7e16b2b2f717",
    order_id: "ord-1098u",
    seller_id: "63d08dbf020d7e16b2b2f718",
    products: ["63d08dbf020d7e16b2b2f719", "63d08dbf020d7e16b2b2f720"],
    subtotal: 5000,
    discount: 500,
    tax: 400,
    shipping_fee: 200,
    total_amount: 5100,
    currency: "INR",
    payment_status: "Paid",
    payment_method: "Credit Card",
    order_status: "Delivered",
    fulfillment_status: "Complete",
    shipping_address: {
      name: "Meera Kapoor",
      address_line1: "12 Sunrise Lane",
      address_line2: "Tower B",
      city: "Ahmedabad",
      state: "Gujarat",
      postal_code: "380001",
      country: "India",
      phone: "+91-1098765432",
      id: "674178f56f4f4917a6af1614",
    },
    billing_address: {
      name: "Meera Kapoor",
      address_line1: "12 Sunrise Lane",
      address_line2: "Tower B",
      city: "Ahmedabad",
      state: "Gujarat",
      postal_code: "380001",
      country: "India",
      phone: "+91-1098765432",
      id: "674178f56f4f4917a6af1615",
    },
    shipment_details: {
      carrier: "Delhivery",
      tracking_number: "DL987654321IN",
      estimated_delivery_date: "2024-12-08T00:00:00.000Z",
      id: "674178f56f4f4917a6af1616",
    },
    createdAt: "2024-11-24T07:40:53.572Z",
    updatedAt: "2024-11-24T07:40:53.572Z",
    version: 0,
  };

const Flipkart = () => {
  return (
    <div>
        <div className="navbar flipkart">Flipkart Products & Orders <span><Link to='/'><a><GoHomeFill /></a></Link> <a><FaUser /></a></span></div>
        <h1>Your Products:</h1>
        <div className="productdisplaycontainer">
            
            <Productbox product={productData}/>
            <Productbox product={productData}/>
            <Productbox product={productData}/>
            <Productbox product={productData}/>
        </div>
        <h1>New Orders</h1>
        <div className="orderboxdisplaycontainer">
            <Orderbox data={orderData}/>
        </div>
    </div>
  )
}

export default Flipkart