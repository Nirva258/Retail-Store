import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { generateId, announceToScreenReader, ariaLabels } from '../utils/accessibility';

function Home() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [heroSectionId] = useState(() => generateId('hero-section'));
  const [categorySectionId] = useState(() => generateId('category-section'));
  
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
    <div className="full-height bg-white" id="main-content" role="main" aria-label="Main content">
      {/* Hero Banner */}
      <section 
        id={heroSectionId}
        className="hero-section flex" 
        style={{display: 'flex', height: '100vh'}}
        aria-label="Hero banner with featured content"
      >
        {/* Left Side - Image */}
        <div className="image-half relative overflow-hidden" style={{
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
        <div className="text-half flex items-center justify-center" style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
          minHeight: '100vh',
          width: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="content-center w-full px-8">
            <h1 className="main-title font-bold text-gray-900 mb-6 leading-tight transition-all duration-500">
              {rotatingTexts[currentTextIndex].heading}
            </h1>
            <p className="subtitle text-gray-600 mb-8 transition-all duration-500">
              {rotatingTexts[currentTextIndex].description}
            </p>
            
            {/* CTA Button */}
              <Link 
                to="/products" 
              className="btn-shop inline-flex items-center justify-center"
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

             {/* Category Highlights */}
             <section 
               id={categorySectionId}
               className="categories-section py-16 bg-white"
               aria-label="Product categories"
             >
               <div className="wrapper mx-auto px-4">
                 <div className="title-wrapper">
                   <h2 className="font-bold mb-10" style={{ fontSize: '32px', color: '#111' }}>
                     Shop by Category
                   </h2>
                 </div>
                 
                 <div className="category-grid grid-cols-3 gap-6 max-w-4xl mx-auto">
                   {[
                     { 
                       name: 'Men', 
                       image: categoryImages.Men[currentImageIndex]
                     },
                     { 
                       name: 'Women', 
                       image: categoryImages.Women[currentImageIndex]
                     },
                     { 
                       name: 'Kids', 
                       image: categoryImages.Kids[currentImageIndex]
                     },
                     { 
                       name: 'Shoes', 
                       image: categoryImages.Shoes[currentImageIndex]
                     },
                     { 
                       name: 'Accessories', 
                       image: categoryImages.Accessories[currentImageIndex]
                     },
                     { 
                       name: 'Sale', 
                       image: categoryImages.Sale[currentImageIndex]
                     }
                   ].map((category, index) => (
                     <Link 
                       key={index}
                       to={`/products?category=${category.name.toLowerCase()}`}
                       className="category-item group relative overflow-hidden bg-gray-100 hover:scale-105 transition-all duration-500 ease-in-out cursor-pointer shadow-sm hover:shadow-md"
                       style={{
                         transform: 'scale(1)',
                         transition: 'transform 0.4s ease, opacity 0.4s ease, box-shadow 0.3s ease',
                         borderRadius: '16px',
                         height: '300px'
                       }}
                       onMouseEnter={(e) => {
                         e.currentTarget.style.transform = 'scale(1.05)';
                       }}
                       onMouseLeave={(e) => {
                         e.currentTarget.style.transform = 'scale(1)';
                       }}
                     >
                       <img 
                         src={category.image} 
                         alt={category.name}
                         className="category-img w-full h-full object-cover transition-transform duration-500 ease-in-out"
                         style={{
                           transform: 'scale(1)',
                           transition: 'transform 0.5s ease'
                         }}
                         onMouseEnter={(e) => {
                           e.target.style.transform = 'scale(1.05)';
                         }}
                         onMouseLeave={(e) => {
                           e.target.style.transform = 'scale(1)';
                         }}
                       />
                       
                     </Link>
                   ))}
                 </div>
               </div>
             </section>

      {/* Quick Categories */}
      <section className="quick-cats py-12 bg-white">
        <div className="wrapper mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop' },
              { name: 'Tops', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop' },
              { name: 'Bottoms', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop' },
              { name: 'Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop' }
            ].map((category, index) => (
              <Link 
                key={index}
                to="/products" 
                className="group relative overflow-hidden rounded-xl aspect-square bg-gray-100"
              >
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Trending Now
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                name: 'Elegant Summer Dress', 
                price: '$89.99', 
                image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop'
              },
              { 
                name: 'Casual Linen Blouse', 
                price: '$65.99', 
                image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop'
              },
              { 
                name: 'Wide-Leg Trousers', 
                price: '$120.99', 
                image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=400&fit=crop'
              }
            ].map((product, index) => (
              <div key={index} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-xl font-bold text-gray-900">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View All Products
            </Link>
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
