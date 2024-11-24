import React, { useEffect, useState } from 'react';
import Productbox from '../components/productbox';
import Orderbox from '../components/orderbox';
import { GoHomeFill } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Amazon = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // Fetch product and order data from API using fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        const productResponse = await fetch('http://localhost:5000/api/products');
        const orderResponse = await fetch('http://localhost:5000/api/orders');
        
        if (!productResponse.ok || !orderResponse.ok) {
          throw new Error('Failed to fetch data');
        }
        
        const productsData = await productResponse.json();
        const ordersData = await orderResponse.json();

        setProducts(productsData);
        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Amazon:</h1>
      <div className="productdisplaycontainer">
        {products.map((product) => (
          <Productbox key={product._id} product={product} />
        ))}
      </div>

      <h1>New Orders</h1>
      <div className="orderboxdisplaycontainer">
        {orders.map((order) => (
          <Orderbox key={order._id} data={order} />
        ))}
      </div>
    </div>
  );
};

export default Amazon;
