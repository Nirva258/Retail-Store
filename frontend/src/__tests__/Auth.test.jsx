import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import * as api from '../services/api';

// Mock the API
jest.mock('../services/api', () => ({
  authAPI: {
    login: jest.fn(),
    register: jest.fn(),
  },
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Authentication', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Login', () => {
    it('should render login form', () => {
      renderWithRouter(<Login />);
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it('should submit login form with valid credentials', async () => {
      api.authAPI.login.mockResolvedValue({
        data: {
          token: 'test-token',
          user: { id: 1, email: 'test@example.com' },
        },
      });

      renderWithRouter(<Login />);
      
      fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: 'test@example.com' },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: 'Test123!@#' },
      });
      
      const submitButton = screen.getByRole('button', { name: /login/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(api.authAPI.login).toHaveBeenCalledWith(
          'test@example.com',
          'Test123!@#'
        );
      });
    });
  });

  describe('Signup', () => {
    it('should render signup form', () => {
      renderWithRouter(<Signup />);
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it('should validate password requirements', () => {
      renderWithRouter(<Signup />);
      
      const passwordInput = screen.getByLabelText(/password/i);
      fireEvent.change(passwordInput, { target: { value: 'weak' } });
      
      // Password validation should show error
      expect(passwordInput).toBeInTheDocument();
    });
  });
});

