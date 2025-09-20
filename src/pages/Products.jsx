import React, { useState, useMemo } from 'react';
import './Products.css';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart.js';

const Products = () => {
  const { items } = useCart();
  const totalItems = items.reduce((acc, i) => acc + i.qty, 0);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Define categories based on your electronics products
  const categories = useMemo(() => {
    const productCategories = [...new Set(products.map(p => p.category).filter(Boolean))];
    return ['all', ...productCategories.sort()];
  }, []);

  // Filter products by search query and category
  const filtered = useMemo(() => {
    let filteredProducts = products;

    // Filter by category first
    if (selectedCategory !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }

    // Then filter by search query
    const q = query.trim().toLowerCase();
    if (q) {
      filteredProducts = filteredProducts.filter(p => (
        p.name.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
      ));
    }

    return filteredProducts;
  }, [query, selectedCategory]);

  const hasQuery = query.trim().length > 0;

  // Format category name for display
  const formatCategoryName = (category) => {
    const categoryMap = {
      'all': 'All Products',
      'test-equipment': 'Test Equipment',
      'soldering': 'Soldering Tools', 
      'microcontrollers': 'Microcontrollers',
      'development-boards': 'Development Boards',
      'power-supplies': 'Power Supplies',
      'components': 'Components',
      'kits': 'Starter Kits',
      'tools': 'Tools',
      'sensors': 'Sensors',
      'modules': 'Modules'
    };
    return categoryMap[category] || category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="container">
      <header className="page-header products-header">
        <h1>Products</h1>
        <Link to="/cart" className="link">Cart ({totalItems})</Link>
      </header>
      
      {/* Category Filter */}
      <div className="category-filter">
        <h3>Categories</h3>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {formatCategoryName(category)}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="products-search-inline">
        <input
          type="text"
          className="search-input simple"
          placeholder="Search products..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Search products"
        />
        {hasQuery && (
          <button className="clear-btn" aria-label="Clear search" onClick={() => setQuery('')}>✕</button>
        )}
        <span className="result-meta" role="status">
          {filtered.length} item{filtered.length !== 1 && 's'} 
          {selectedCategory !== 'all' && ` in ${formatCategoryName(selectedCategory)}`}
        </span>
      </div>

      {/* Products Grid */}
      <div className="grid products-grid" data-count={filtered.length}>
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        {filtered.length === 0 && (
          <div className="no-results" role="alert">
            No products match your {hasQuery ? 'search' : 'criteria'}.
            {selectedCategory !== 'all' && (
              <button 
                className="reset-filter-btn" 
                onClick={() => setSelectedCategory('all')}
              >
                View all categories
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
