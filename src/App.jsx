import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import BlogPage from './Pages/BlogPage'
import ContactPage from './Pages/ContactPage'
import ProductDetails from './Pages/ProductDetails'


const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const dummyItems = [
    { id: 1, name: 'Sample product A' },
    { id: 2, name: 'Sample product B' },
  ];

  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </>
  )
}

export default App