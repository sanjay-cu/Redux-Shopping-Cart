import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div
      style={{
        backgroundColor: '#87CEFA',
        minHeight: '100vh',
        padding: '20px',
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          fontStyle: 'italic',
          fontWeight: 'bold',
        }}
      >
        Redux Shopping Cart
      </h1>

      <ProductList />
      <Cart />
    </div>
  );
}

export default App;