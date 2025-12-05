import React, { useState, useEffect } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { sanitizeInput, validateName, validateEmail, validatePassword } from '../utils/security';
import { showSuccess } from '../utils/notifications';
import '../App.css';
          


// Signup page component
function Signup() {
  const [fullName, setFullName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [emailAvailable, setEmailAvailable] = useState(null);
  const [checkingEmail, setCheckingEmail] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  // Real-time email availability check
  useEffect(() => {
    const checkEmailAvailability = async () => {
      if (!userEmail || !validateEmail(userEmail)) {
        setEmailAvailable(null);
        return;
      }

      setCheckingEmail(true);
      try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/check-username`, {
          email: userEmail
        });
        setEmailAvailable(response.data.available);
      } catch (error) {
        console.error('Error checking email availability:', error);
        setEmailAvailable(null);
      } finally {
        setCheckingEmail(false);
      }
    };

    const debounceTimer = setTimeout(checkEmailAvailability, 500);
    return () => clearTimeout(debounceTimer);
  }, [userEmail]);

  // Handle form submission
  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    // Sanitize inputs
    const sanitizedName = sanitizeInput(fullName);
    const sanitizedEmail = sanitizeInput(userEmail);
    const sanitizedPassword = sanitizeInput(userPassword);

    // Validate name
    const nameValidation = validateName(sanitizedName);
    if (!nameValidation.isValid) {
      setErrorMsg(Object.values(nameValidation.errors).find(error => error) || 'Invalid name');
      setIsLoading(false);
      return;
    }

    // Validate email
    if (!validateEmail(sanitizedEmail)) {
      setErrorMsg('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(sanitizedPassword);
    if (!passwordValidation.isValid) {
      setErrorMsg(Object.values(passwordValidation.errors).find(error => error) || 'Invalid password');
      setIsLoading(false);
      return;
    }

    // Check if passwords match
    if (sanitizedPassword !== confirmPass) {
      setErrorMsg('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      const result = await register(sanitizedName, sanitizedEmail, sanitizedPassword);
      if (result.success) {
        showSuccess('Account created successfully! Please login.');
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        setErrorMsg(result.error);
      }
    } catch (error) {
      setErrorMsg('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#fafaf9', minHeight: '100vh'}}>
      <div className="max-w-md w-full">
        <div className="bg-white py-12 px-10 shadow-lg rounded-lg border border-gray-200" style={{backgroundColor: 'white', padding: '3rem 2.5rem', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', border: '1px solid #e5e7eb'}}>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{fontSize: '1.875rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem'}}>
              Sign Up
            </h2>
          </div>
          
          <form className="signup-form" onSubmit={handleSignup} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            {errorMsg && (
              <div className="error-message" style={{backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.375rem', fontSize: '0.875rem', textAlign: 'center'}}>
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2" style={{display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem'}}>
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                style={{width: '100%', padding: '0.75rem', fontSize: '1rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', outline: 'none'}}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2" style={{display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem'}}>
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                style={{width: '100%', padding: '0.75rem', fontSize: '1rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', outline: 'none'}}
                placeholder="Enter your email"
              />
              {userEmail && validateEmail(userEmail) && (
                <div className="mt-1 text-xs">
                  {checkingEmail ? (
                    <span className="text-gray-500">Checking availability...</span>
                  ) : emailAvailable === true ? (
                    <span className="text-green-600">✓ Email is available</span>
                  ) : emailAvailable === false ? (
                    <span className="text-red-600">✗ Email is already registered</span>
                  ) : null}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2" style={{display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem'}}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                style={{width: '100%', padding: '0.75rem', fontSize: '1rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', outline: 'none'}}
                placeholder="Enter your password"
                minLength={6}
              />
              <p className="mt-1 text-xs text-gray-500" style={{marginTop: '0.25rem', fontSize: '0.75rem', color: '#6b7280'}}>Must be at least 6 characters long</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-900 mb-2" style={{display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem'}}>
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                className="w-full px-3 py-3 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                style={{width: '100%', padding: '0.75rem', fontSize: '1rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', outline: 'none'}}
                placeholder="Confirm your password"
              />
            </div>

            <div className="flex items-start" style={{display: 'flex', alignItems: 'flex-start'}}>
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded mt-1"
                style={{height: '1rem', width: '1rem', color: '#d97706', marginTop: '0.25rem', borderRadius: '0.25rem'}}
              />
              <label htmlFor="terms" className="ml-3 block text-sm text-gray-700" style={{marginLeft: '0.75rem', display: 'block', fontSize: '0.875rem', color: '#374151'}}>
                I agree to the{' '}
                <a href="#" className="text-amber-700 hover:text-amber-800 font-medium" style={{color: '#b45309', fontWeight: '500', textDecoration: 'none'}}>
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-amber-700 hover:text-amber-800 font-medium" style={{color: '#b45309', fontWeight: '500', textDecoration: 'none'}}>
                  Privacy Policy
                </a>
              </label>
            </div>

            <div className="pt-4" style={{paddingTop: '1rem'}}>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-amber-700 text-white text-base font-medium rounded-md hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{width: '100%', padding: '0.75rem 1rem', backgroundColor: '#b45309', color: 'white', fontSize: '1rem', fontWeight: '500', borderRadius: '0.375rem', border: 'none', cursor: 'pointer'}}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" style={{animation: 'spin 1s linear infinite', marginLeft: '-0.25rem', marginRight: '0.75rem', height: '1.25rem', width: '1.25rem', color: 'white'}}>
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating account...
                  </div>
                ) : (
                  'Sign Up'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Enhanced Footer */}
        <div className="mt-12 text-center" style={{marginTop: '3rem', textAlign: 'center'}}>
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 py-8 px-8 rounded-xl shadow-lg border border-amber-200" style={{
            background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fbbf24 100%)',
            padding: '2rem 2rem',
            borderRadius: '0.75rem',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid #fde68a',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '-10px',
              right: '-10px',
              width: '40px',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '50%',
              zIndex: 1
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-15px',
              left: '-15px',
              width: '30px',
              height: '30px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              zIndex: 1
            }}></div>
            
            <div style={{position: 'relative', zIndex: 2}}>
              <p className="text-amber-800 font-medium text-lg" style={{color: '#92400e', fontWeight: '500', margin: 0, fontSize: '1.125rem'}}>
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  className="text-amber-700 hover:text-amber-900 font-semibold underline transition-all duration-200" 
                  style={{
                    color: '#b45309', 
                    fontWeight: '600', 
                    textDecoration: 'underline',
                    transition: 'all 0.2s ease',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '0.25rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(180, 83, 9, 0.1)';
                    e.target.style.color = '#7c2d12';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#b45309';
                  }}
                >
                  Sign in here
                </Link>
              </p>
              <div className="mt-3" style={{marginTop: '0.75rem'}}>
                <p className="text-amber-600 text-sm" style={{color: '#a16207', fontSize: '0.875rem', margin: 0}}>
                  Welcome to our community
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;