import React from 'react';

function Products() {
  const products = [
    {
      id: 1,
      name: 'Elegant Summer Dress',
      description: 'Crafted with sustainable fabrics for effortless style.',
      price: '$89',
      image: 'https://via.placeholder.com/300x250?text=Elegant+Dress',
    },
    {
      id: 2,
      name: 'Casual Linen Blouse',
      description: 'Breathable and versatile for everyday wear.',
      price: '$65',
      image: 'https://via.placeholder.com/300x250?text=Casual+Blouse',
    },
    {
      id: 3,
      name: 'Wide-Leg Trousers',
      description: 'Flowing silhouette inspired by Parisian ease.',
      price: '$120',
      image: 'https://via.placeholder.com/300x250?text=Wide-Leg+Pants',
    },
  ];

  return (
    <section id="shop" className="products">
      <h2>Featured Collection</h2>
      <div className="grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="price">{product.price}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;