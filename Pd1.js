// ProductCard Component
function ProductCard({ name, price, status }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {status}</p>
    </div>
  );
}

// App Component
function App() {
  const products = [
    { name: "Wireless Mouse", price: 25.99, status: "In Stock" },
    { name: "Keyboard", price: 45.5, status: "Out of Stock" },
    { name: "Monitor", price: 199.99, status: "In Stock" }
  ];

  return (
    <div className="container">
      <h2>Products List</h2>
      <div className="product-list">
        {products.map((item, index) => (
          <ProductCard 
            key={index}
            name={item.name} 
            price={item.price} 
            status={item.status} 
          />
        ))}
      </div>
    </div>
  );
}

// Render App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
