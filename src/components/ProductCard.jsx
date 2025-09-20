import React, { useMemo } from 'react';
import { useCart } from '../context/useCart.js';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addItem, items, updateQty } = useCart();
  const qty = items.find(i => i.id === product.id)?.qty || 0;
  const inr = useMemo(() => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR' }), []);
  return (
  <div className="product-card">
      {qty > 0 && (
        <span className="product-qty-badge" aria-label={`Quantity in cart: ${qty}`}>{qty}</span>
      )}
      <h3>{product.name}</h3>
      <p className="muted">SKU: {product.sku}</p>
      <p>{product.description}</p>
      <p className="price">{inr.format(product.price)}</p>
      {qty === 0 ? (
        <button onClick={() => addItem(product, 1)}>Add to Cart</button>
      ) : (
        <div className="qty-controls split">
          <button aria-label={`Decrease quantity from ${qty} to ${qty-1 <=0 ? 0 : qty-1}`} onClick={() => updateQty(product.id, qty - 1)}>-</button>
          <button aria-label={`Increase quantity from ${qty} to ${qty+1}`} onClick={() => addItem(product, 1)}>+</button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
