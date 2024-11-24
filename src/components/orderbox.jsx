import React from "react";

const Orderbox = ({ data }) => {
  return (
    <div className="product-boxO">
     
      <div>
      <h2>Order Details</h2>
      <p><strong>Order ID:</strong> {data.order_id}</p>
      <p><strong>Store ID:</strong> {data.store_id}</p>
      <p><strong>Product ID:</strong> {data.product_id}</p>
      <p><strong>Seller ID:</strong> {data.seller_id}</p>
      <h3>Products:</h3>
      <div>
        {data.products.map((product) => (
          <p key={product}>{product}</p>
        ))}
      </div>
      </div>
<div>
<h3>Pricing Details:</h3>
      <p><strong>Subtotal:</strong> ₹{data.subtotal}</p>
      <p><strong>Discount:</strong> ₹{data.discount}</p>
      <p><strong>Tax:</strong> ₹{data.tax}</p>
      <p><strong>Shipping Fee:</strong> ₹{data.shipping_fee}</p>
      <p><strong>Total Amount:</strong> ₹{data.total_amount}</p>
      <p><strong>Currency:</strong> {data.currency}</p>
</div>
     <div>
     <h3>Payment Details:</h3>
      <p><strong>Status:</strong> {data.payment_status}</p>
      <p><strong>Method:</strong> {data.payment_method}</p>
      <h3>Order Status:</h3>
      <p><strong>Status:</strong> {data.order_status}</p>
      <p><strong>Fulfillment:</strong> {data.fulfillment_status}</p>
     </div>
    <div>
    <h3>Shipping Address:</h3>
      <p><strong>Name:</strong> {data.shipping_address.name}</p>
      <p><strong>Address Line 1:</strong> {data.shipping_address.address_line1}</p>
      <p><strong>Address Line 2:</strong> {data.shipping_address.address_line2}</p>
      <p><strong>City:</strong> {data.shipping_address.city}</p>
      <p><strong>State:</strong> {data.shipping_address.state}</p>
      <p><strong>Postal Code:</strong> {data.shipping_address.postal_code}</p>
      <p><strong>Country:</strong> {data.shipping_address.country}</p>
      <p><strong>Phone:</strong> {data.shipping_address.phone}</p>
    </div>
     <div>

     <h3>Billing Address:</h3>
      <p><strong>Name:</strong> {data.billing_address.name}</p>
      <p><strong>Address Line 1:</strong> {data.billing_address.address_line1}</p>
      <p><strong>Address Line 2:</strong> {data.billing_address.address_line2}</p>
      <p><strong>City:</strong> {data.billing_address.city}</p>
      <p><strong>State:</strong> {data.billing_address.state}</p>
      <p><strong>Postal Code:</strong> {data.billing_address.postal_code}</p>
      <p><strong>Country:</strong> {data.billing_address.country}</p>
      <p><strong>Phone:</strong> {data.billing_address.phone}</p>
     </div>
    <div>
    <h3>Shipment Details:</h3>
      <p><strong>Carrier:</strong> {data.shipment_details.carrier}</p>
      <p><strong>Tracking Number:</strong> {data.shipment_details.tracking_number}</p>
      <p><strong>Estimated Delivery:</strong> {new Date(data.shipment_details.estimated_delivery_date).toDateString()}</p>
      <h3>Meta:</h3>
      <p><strong>Created At:</strong> {new Date(data.createdAt).toLocaleString()}</p>
      <p><strong>Updated At:</strong> {new Date(data.updatedAt).toLocaleString()}</p>
      <p><strong>Version:</strong> {data.version}</p>
    </div>
    </div>
  );
};

export default Orderbox;
