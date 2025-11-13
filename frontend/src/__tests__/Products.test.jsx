import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Products from '../pages/Products';
import { CartProvider } from '../contexts/CartContext';
import { AuthProvider } from '../contexts/AuthContext';
import * as api from '../services/api';

// Mock the API
jest.mock('../services/api', () => ({
  productAPI: {
    getProducts: jest.fn(),
    getCategories: jest.fn(),
  },
}));

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          {component}
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Products Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.productAPI.getProducts.mockResolvedValue({
      data: {
        products: [
          {
            id: 1,
            name: 'Test Product',
            price: 29.99,
            category: 'Shirts',
            image_url: 'https://example.com/image.jpg',
            variants: [{ id: 1, stock: 10 }],
            averageRating: 4.5,
            reviewCount: 10,
          },
        ],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: 1,
        },
      },
    });
    api.productAPI.getCategories.mockResolvedValue({
      data: ['Shirts', 'Pants', 'Shoes'],
    });
  });

  it('should render products page', async () => {
    renderWithProviders(<Products />);
    
    await waitFor(() => {
      expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    });
  });

  it('should display search input', () => {
    renderWithProviders(<Products />);
    expect(screen.getByPlaceholderText(/Search by name/i)).toBeInTheDocument();
  });

  it('should filter products by search query', async () => {
    renderWithProviders(<Products />);
    
    const searchInput = screen.getByPlaceholderText(/Search by name/i);
    fireEvent.change(searchInput, { target: { value: 'Test' } });
    
    await waitFor(() => {
      expect(api.productAPI.getProducts).toHaveBeenCalled();
    });
  });

  it('should display category filter', async () => {
    renderWithProviders(<Products />);
    
    await waitFor(() => {
      expect(screen.getByText(/All Categories/i)).toBeInTheDocument();
    });
  });
});

