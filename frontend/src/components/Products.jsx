import React, { useState } from 'react';

function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const products = [
    { id: 1, name: 'Elegant Summer Dress', description: 'Sustainable fabrics.', price: '$89', category: 'Dress', image: 'https://via.placeholder.com/300x250?text=Elegant+Dress' },
    { id: 2, name: 'Casual Linen Blouse', description: 'Breathable and versatile.', price: '$65', category: 'Blouse', image: 'https://via.placeholder.com/300x250?text=Casual+Blouse' },
    { id: 3, name: 'Wide-Leg Trousers', description: 'Parisian ease.', price: '$120', category: 'Trousers', image: 'https://via.placeholder.com/300x250?text=Wide-Leg+Pants' },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (category === 'All' || product.category === category)
  );

  return (
    <section id="shop" className="products">
      <h2>Featured Collection</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="category-select">
          <option value="All">All Categories</option>
          <option value="Dress">Dress</option>
          <option value="Blouse">Blouse</option>
          <option value="Trousers">Trousers</option>
        </select>
      </div>
      <div className="grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="price">{product.price}</div>
              <button className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;