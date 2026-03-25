import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import { Button, TextField } from '@mui/material';

export default function Cart() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        borderRadius: '15px',
        backgroundColor: '#ffffff',
        boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
      }}
    >
      <h2>Cart</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: '15px' }}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>

          <TextField
            type="number"
            size="small"
            value={item.quantity}
            onChange={(e) =>
              dispatch(
                updateQuantity({
                  id: item.id,
                  quantity: Number(e.target.value),
                })
              )
            }
            style={{ marginRight: '10px', width: '80px' }}
          />

          <Button
            variant="outlined"
            color="error"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </Button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}