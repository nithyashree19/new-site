import React from 'react';
import { useCart } from '../context/useCart.js';
import { formatINR } from '../utils/formatCurrency.js';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQty, removeItem } = useCart();
  return (
    <tr>
      <td>{item.name}</td>
      <td>{item.sku}</td>
  <td>{formatINR(item.price)}</td>
      <td>
        <input
          type="number"
          min={1}
          value={item.qty}
          onChange={(e) => updateQty(item.id, parseInt(e.target.value, 10) || 1)}
          style={{ width: '60px' }}
        />
      </td>
  <td>{formatINR(item.price * item.qty)}</td>
      <td>
  <button className="link cart-item-remove danger" onClick={() => removeItem(item.id)}>Remove</button>
      </td>
    </tr>
  );
};

export default CartItem;
