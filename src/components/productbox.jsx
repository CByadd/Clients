import React from 'react';

const Productbox = ({ product }) => {
  if (!product) {
    return <div>No product data available.</div>;
  }

  const {
    name,
    description,
    category,
    price,
    currency,
    images,
    attributes,
    tags,
    weight,
    dimensions,
    sku,
    barcode,
    condition,
    stock_tracking_enabled,
    status,
  } = product;

  return (
    <div className="product-box">
      <h2>{name}</h2>
      <p><strong>Description:</strong> {description}</p>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Price:</strong> {currency} {price}</p>
      
      <div className="images">
        <h4>Images:</h4>
        {images?.map((image, index) => (
          <div key={image._id?.$oid || index} className="image-container">
            <img
              src={image.image_url}
              alt={image.alt_text}
              width={image.dimensions?.width?.$numberInt || 100}
              height={image.dimensions?.height?.$numberInt || 100}
            />
            <p>{image.alt_text}</p>
          </div>
        ))}
      </div>

      <div className="attributes">
        <h4>Attributes:</h4>
        <p><strong>Brand:</strong> {attributes.brand}</p>
        <p><strong>Resolution:</strong> {attributes.resolution}</p>
        <p><strong>Features:</strong> {attributes.features?.join(', ')}</p>
      </div>

      <div className="tags">
        <h4>Tags:</h4>
        <p>{tags?.join(', ')}</p>
      </div>

      <div className="dimensions">
        <h4>Dimensions:</h4>
        <p>
          {dimensions?.length?.$numberInt} x {dimensions?.width?.$numberInt} x {dimensions?.height?.$numberInt} {dimensions?.unit}
        </p>
      </div>

      <div className="details">
        <p><strong>SKU:</strong> {sku}</p>
        <p><strong>Barcode:</strong> {barcode}</p>
        <p><strong>Condition:</strong> {condition}</p>
        <p><strong>Stock Tracking:</strong> {stock_tracking_enabled ? 'Enabled' : 'Disabled'}</p>
        <p><strong>Status:</strong> {status}</p>
      </div>
    </div>
  );
};

export default Productbox;
