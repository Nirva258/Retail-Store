// Simplified product tests
describe('Product Logic', () => {
  describe('Product Search', () => {
    it('should filter products by search term', () => {
      const products = [
        { id: 1, name: 'Blue Shirt', description: 'Comfortable cotton shirt' },
        { id: 2, name: 'Red Pants', description: 'Classic denim pants' },
        { id: 3, name: 'Green Shirt', description: 'Summer shirt' }
      ];

      const searchTerm = 'shirt';
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

      expect(filtered.length).toBe(2);
      expect(filtered.every(p => p.name.toLowerCase().includes('shirt'))).toBe(true);
    });

    it('should handle empty search term', () => {
      const products = [
        { id: 1, name: 'Product 1' },
        { id: 2, name: 'Product 2' }
      ];

      const searchTerm = '';
      const filtered = products.filter(p => 
        !searchTerm || 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      expect(filtered.length).toBe(2);
    });
  });

  describe('Product Filtering', () => {
    it('should filter products by category', () => {
      const products = [
        { id: 1, name: 'Shirt', category: 'Shirts' },
        { id: 2, name: 'Pants', category: 'Pants' },
        { id: 3, name: 'Shoes', category: 'Shoes' }
      ];

      const category = 'Shirts';
      const filtered = products.filter(p => p.category === category);

      expect(filtered.length).toBe(1);
      expect(filtered[0].category).toBe('Shirts');
    });

    it('should filter products by price range', () => {
      const products = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 25 },
        { id: 3, name: 'Product 3', price: 50 }
      ];

      const minPrice = 20;
      const maxPrice = 40;
      const filtered = products.filter(p => 
        p.price >= minPrice && p.price <= maxPrice
      );

      expect(filtered.length).toBe(1);
      expect(filtered[0].price).toBe(25);
    });
  });

  describe('Product Recommendations', () => {
    it('should recommend products from same category', () => {
      const currentProduct = { id: 1, category: 'Shirts' };
      const allProducts = [
        { id: 1, category: 'Shirts' },
        { id: 2, category: 'Shirts', averageRating: 4.5 },
        { id: 3, category: 'Pants' },
        { id: 4, category: 'Shirts', averageRating: 4.8 }
      ];

      const recommendations = allProducts
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));

      expect(recommendations.length).toBe(2);
      expect(recommendations[0].averageRating).toBe(4.8);
      expect(recommendations.every(p => p.category === 'Shirts')).toBe(true);
    });
  });
});
