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

  return (
    <div className="container mt-5">
      <form className="position-relative">
        <input
          className="form-control me-2"
          type="text"
          placeholder="Search a product"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query.trim() && products.length > 0 && (
          <ul className="list-group position-absolute w-100 mt-1 z-3">
            {products.map((product) => (
              <li key={product.id} className="list-group-item">
                {product.name}
              </li>
            ))}
          </ul>
        )}
      </form>
    </div>
  );
}

export default App;
