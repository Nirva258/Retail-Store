import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const rotatingTexts = [
    {
      heading: "New Arrivals",
      description: "Discover timeless pieces for everyone."
    },
    {
      heading: "Summer Collection",
      description: "Fresh styles for the warm season ahead."
    },
    {
      heading: "Premium Quality",
      description: "Crafted with care, designed for comfort."
    },
    {
      heading: "Style for All",
      description: "Fashion that fits your unique personality."
    }
  ];

  const categoryImages = {
    Men: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1610384104075-80269279d771?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594938299272-2f18166198ef?w=400&h=400&fit=crop'
    ],
    Women: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop'
    ],
    Kids: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1503454537195-1dcabb3ff4c8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ],
    Shoes: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4da?w=400&h=400&fit=crop'
    ],
    Accessories: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
    ],
    Sale: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ]
  };

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => 
        (prevIndex + 1) % rotatingTexts.length
      );
    }, 55000); // Change every 55 seconds

    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % 3 // Rotate through 3 images
      );
    }, 30000); // Change every 30 seconds

    return () => {
      clearInterval(textInterval);
      clearInterval(imageInterval);
    };
  }, [rotatingTexts.length]);
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="h-screen flex" style={{display: 'flex', height: '100vh'}}>
        {/* Left Side - Image */}
        <div className="w-1/2 relative overflow-hidden" style={{
          width: '50%',
          height: '100vh',
          display: 'block'
        }}>
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1200&fit=crop" 
            alt="Fashion Model"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>
        
        {/* Right Side - Headline + Text + Button */}
        <div className="w-1/2 flex items-center justify-center" style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
          minHeight: '100vh',
          width: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="text-center w-full px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight transition-all duration-500">
              {rotatingTexts[currentTextIndex].heading}
            </h1>
            <p className="text-xl text-gray-600 mb-8 transition-all duration-500">
              {rotatingTexts[currentTextIndex].description}
            </p>
            
            {/* CTA Button */}
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center"
              style={{
                background: '#000000',
                color: 'white',
                padding: '16px 40px',
                borderRadius: '8px',
                fontWeight: '700',
                letterSpacing: '0.5px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
                fontSize: '1rem',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ff6f61';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(255, 111, 97, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#000000';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fef3c7 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative background elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        
        <div className="container mx-auto px-4" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 1 }}>
          <div className="text-center mb-16">
            <div style={{
              display: 'inline-block',
              padding: '8px 24px',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: '50px',
              marginBottom: '1rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#d97706',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              ✨ Discover Your Style
            </div>
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #111827 0%, #374151 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}>
              Shop by Category
            </h2>
            <p style={{
              fontSize: '1.25rem',
              color: '#6B7280',
              maxWidth: '700px',
              margin: '0 auto',
              fontWeight: '500'
            }}>
              Explore our curated collections designed for every moment and mood
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {[
              { 
                name: 'Men', 
                image: categoryImages.Men[currentImageIndex],
                description: 'Classic & Modern Styles',
                color: '#3b82f6',
                icon: '👔'
              },
              { 
                name: 'Women', 
                image: categoryImages.Women[currentImageIndex],
                description: 'Elegant & Trendy Fashion',
                color: '#ec4899',
                icon: '👗'
              },
              { 
                name: 'Kids', 
                image: categoryImages.Kids[currentImageIndex],
                description: 'Fun & Comfortable Wear',
                color: '#10b981',
                icon: '🎈'
              },
              { 
                name: 'Shoes', 
                image: categoryImages.Shoes[currentImageIndex],
                description: 'Step Out in Style',
                color: '#8b5cf6',
                icon: '👟'
              },
              { 
                name: 'Accessories', 
                image: categoryImages.Accessories[currentImageIndex],
                description: 'Complete Your Look',
                color: '#f59e0b',
                icon: '💍'
              },
              { 
                name: 'Sale', 
                image: categoryImages.Sale[currentImageIndex],
                description: 'Amazing Deals!',
                color: '#ef4444',
                icon: '🔥'
              }
            ].map((category, index) => (
              <Link 
                key={index}
                to={`/products?category=${encodeURIComponent(category.name.toLowerCase())}`}
                style={{
                  position: 'relative',
                  height: '420px',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  background: 'white',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  transform: 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
                }}
              >
                {/* Image Container */}
                <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                  <img 
                    src={category.image} 
                    alt={category.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.85) 100%)`
                  }} />
                  
                  {/* Icon Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '60px',
                    height: '60px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.75rem',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    backdropFilter: 'blur(10px)'
                  }}>
                    {category.icon}
                  </div>
                  
                  {/* Content */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '2rem',
                    color: 'white',
                    zIndex: 2
                  }}>
                    {/* Category Badge */}
                    <div style={{
                      display: 'inline-block',
                      padding: '6px 16px',
                      background: category.color,
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      marginBottom: '1rem'
                    }}>
                      {category.name}
                    </div>
                    
                    <h3 style={{
                      fontSize: '1.75rem',
                      fontWeight: '800',
                      marginBottom: '0.5rem',
                      color: 'white'
                    }}>
                      {category.name}
                    </h3>
                    
                    <p style={{
                      fontSize: '0.95rem',
                      color: 'rgba(255, 255, 255, 0.9)',
                      marginBottom: '1.25rem',
                      fontWeight: '400'
                    }}>
                      {category.description}
                    </p>
                    
                    {/* Explore Button */}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '12px 24px',
                      background: 'white',
                      color: '#111827',
                      borderRadius: '12px',
                      fontSize: '0.875rem',
                      fontWeight: '700',
                      transition: 'all 0.3s ease',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = category.color;
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'white';
                      e.currentTarget.style.color = '#111827';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                    >
                      Explore Now
                      <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Trusted by Fashion Lovers
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">10K+</div>
              <div className="text-gray-600 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">500+</div>
              <div className="text-gray-600 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">4.9★</div>
              <div className="text-gray-600 text-sm">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">24/7</div>
              <div className="text-gray-600 text-sm">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          
          <div className="grid grid-cols-2 gap-6" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-600 mb-3 text-sm">"Amazing quality and fast shipping! The dress fits perfectly."</p>
              <div className="flex items-center">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Sarah Johnson</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-600 mb-3 text-sm">"Great customer service and easy returns. Will shop here again!"</p>
              <div className="flex items-center">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Maria Chen</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-600 mb-3 text-sm">"Love the variety of styles. Found the perfect outfit!"</p>
              <div className="flex items-center">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Alex Lee</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-600 mb-3 text-sm">"Excellent shopping experience! Fast delivery and great quality products."</p>
              <div className="flex items-center">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">John Davis</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
