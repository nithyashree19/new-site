import React, { useState } from 'react';
import './Cart.css';
import { useCart } from '../context/useCart.js';
import { formatINR } from '../utils/formatCurrency.js';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import InvoiceModal from '../components/InvoiceModal.jsx';


const Cart = () => {
  const { items, totals } = useCart();
  const [showInvoice, setShowInvoice] = useState(false);

  const hasItems = items.length > 0;

  return (
    <div className="container">
      <header className="page-header">
        <h1>Your Cart</h1>
        <Link to="/products" className="link">Continue Shopping</Link>
      </header>
  {!hasItems && <p className="cart-empty">Your cart is empty.</p>}
      {hasItems && (
        <>
          <div className="table-wrapper">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Line Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => <CartItem key={item.id} item={item} />)}
              </tbody>
            </table>
          </div>
          <div className="totals-box">
            <p>Subtotal: <strong>{formatINR(totals.subtotal)}</strong></p>
            <p>Tax ({(totals.taxRate*100).toFixed(0)}%): <strong>{formatINR(totals.tax)}</strong></p>
            <p>Grand Total: <strong>{formatINR(totals.grand)}</strong></p>
            <button onClick={() => setShowInvoice(true)}>Generate Invoice</button>
          </div>
        </>
      )}
      <InvoiceModal open={showInvoice} onClose={() => setShowInvoice(false)} />
    </div>
  );
};

export default Cart;
