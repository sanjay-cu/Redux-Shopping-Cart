import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { Button, Card, CardContent, Grid } from '@mui/material';

const products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Phone', price: 20000 },
  { id: 3, name: 'Headphones', price: 3000 },
  { id: 4, name: 'Keyboard', price: 1500 },
  { id: 5, name: 'Mouse', price: 800 },
  { id: 6, name: 'Monitor', price: 12000 },
  { id: 7, name: 'Speaker', price: 2500 },
  { id: 8, name: 'Smart Watch', price: 5000 },
  { id: 9, name: 'Tablet', price: 15000 },
  { id: 10, name: 'Camera', price: 30000 },
  { id: 11, name: 'Printer', price: 7000 },
  { id: 12, name: 'Router', price: 2500 },
  { id: 13, name: 'Power Bank', price: 6000 },
  { id: 14, name: 'USB Flash Drive', price: 700 },
  { id: 15, name: 'Gaming Console', price: 40000 },
  { id: 16, name: 'Microphone', price: 3500 }
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <Grid container spacing={3}>
      {products.map(p => (
        <Grid item xs={12} sm={6} md={4} key={p.id}>
          <Card
            sx={{
              padding: 2,
              borderRadius: '15px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
              transition: '0.3s',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 12px 25px rgba(0,0,0,0.5)',
              },
            }}
          >
            <CardContent>
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>

              <Button
                variant="contained"
                fullWidth
                onClick={() => dispatch(addToCart(p))}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}