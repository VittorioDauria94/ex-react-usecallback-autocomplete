// Funzione di debounce generica
function debounce(callback, delay) {
  let timer;

  return (value) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(value);
    }, delay);
  };
}

import { useState, useEffect, useCallback } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const debouncedSearch = useCallback(
    debounce(
      (query) =>
        fetch(`http://localhost:3333/products?search=${query}`)
          .then((res) => res.json())
          .then((data) => setProducts(data))
          .catch((err) => console.error(err)),
      500,
    ),
    [],
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query]);

  function handleSelectProduct(id, name) {
    setQuery(name);
    setShowDropdown(false);

    fetch(`http://localhost:3333/products/${id}`)
      .then((res) => res.json())
      .then((data) => setSelectedProduct(data))
      .catch((err) => console.error(err));
  }

  return (
    <div className="container mt-5">
      <form className="position-relative" autoComplete="off">
        <input
          id="search"
          className="form-control me-2"
          type="text"
          placeholder="Search a product"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
        />

        {showDropdown && query.trim() && products.length > 0 && (
          <ul className="list-group position-absolute w-100 mt-1 z-3">
            {products.map((product) => (
              <li key={product.id} className="list-group-item">
                <button
                  type="button"
                  className="btn w-100 text-start border-0"
                  onClick={() => handleSelectProduct(product.id, product.name)}
                >
                  {product.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      {selectedProduct && (
        <div className="card my-4">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="card-img-top"
          />
          <div className="card-body">
            <h2 className="card-title">{selectedProduct.name}</h2>
            <p className="card-text">{selectedProduct.description}</p>
            <p className="card-text fw-bold">€ {selectedProduct.price}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
