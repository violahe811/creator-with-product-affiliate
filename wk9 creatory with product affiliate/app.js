// LiveDashboard component
function LiveDashboard() {

  // Track current creator
  const [creator, setCreator] = React.useState("Alice");

  // Product list
  const products = [
    { name: "Lipstick", price: 20 },
    { name: "Skincare", price: 50 },
    { name: "Perfume", price: 80 }
  ];

  // State for performance
  const [sales, setSales] = React.useState(0);
  const [gmv, setGmv] = React.useState(0);
  const [lastProduct, setLastProduct] = React.useState("");

  // Handle selling a product
  const sellProduct = (product) => {
    setSales(sales + 1);
    setGmv(gmv + product.price);
    setLastProduct(product.name);
  };

  return (
    <div className="dashboard">

      <h2>Live Dashboard</h2>

      {/* Creator panel */}
      <div className="panel">
        <h3>Creator</h3>
        <button onClick={() => setCreator("Alice")}>Alice</button>
        <button onClick={() => setCreator("Bob")}>Bob</button>
        <p>Current: {creator}</p>
      </div>

      {/* Performance panel */}
      <div className="panel">
        <h3>Performance</h3>
        <p>Sales: {sales}</p>
        <p>GMV: ${gmv}</p>

        {/* Conditional rendering */}
        <p className={gmv > 200 ? "hot" : ""}>
          {gmv > 200 ? "Hot Product 🔥" : "Keep selling"}
        </p>
      </div>

      {/* Product selling panel */}
      <div className="panel">
        <h3>Products</h3>

        {products.map((product, index) => (
          <button key={index} onClick={() => sellProduct(product)}>
            Sell {product.name} (${product.price})
          </button>
        ))}

        <p>Last sold: {lastProduct}</p>
      </div>

    </div>
  );
}

// Render React component
ReactDOM.createRoot(document.getElementById('react-root')).render(<LiveDashboard />);