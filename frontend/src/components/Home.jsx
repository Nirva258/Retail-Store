import React from 'react';

function Hero() {
  const quotes = [
    "Fashion is the armor to survive the reality of everyday life.",
    "Style is a way to say who you are without speaking.",
    "Clothes mean nothing until someone lives in them.",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  
  return (
    <section id="main-section" className="banner">
      <h1>IRVA</h1>
      <p>Where individuality meets intention. Timeless pieces for the modern, conscious wearer.</p>
      <a href="#shop" className="shop-btn">Shop the Collection</a>
      <p>{randomQuote}</p>
    </section>
  );
}

export default Hero;