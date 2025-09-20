import React, { useState, useEffect } from 'react';
import { products as initialProducts } from '../../data/products';

const ProductsManager = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    category: '',
    description: '',
    stock: '',
    image: ''
  });

  // Load products from localStorage or use initial products
  useEffect(() => {
    const savedProducts = localStorage.getItem('sdq_products');
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);
        if (parsedProducts.length > 0) {
          setProducts(parsedProducts);
        } else {
          setProducts(initialProducts);
          localStorage.setItem('sdq_products', JSON.stringify(initialProducts));
        }
      } catch (error) {
        console.error('Error parsing saved products:', error);
        setProducts(initialProducts);
        localStorage.setItem('sdq_products', JSON.stringify(initialProducts));
      }
    } else {
      setProducts(initialProducts);
      localStorage.setItem('sdq_products', JSON.stringify(initialProducts));
    }
  }, []);

  // Save products to localStorage whenever products state changes
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('sdq_products', JSON.stringify(products));
    }
  }, [products]);

  // Get unique categories
  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.sku || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Format price in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      sku: '',
      price: '',
      category: '',
      description: '',
      stock: '',
      image: ''
    });
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      sku: product.sku || '',
      price: product.price?.toString() || '',
      category: product.category || '',
      description: product.description || '',
      stock: product.stock?.toString() || '0',
      image: product.image || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (productId, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"? This action cannot be undone.`)) {
      const updatedProducts = products.filter(p => p.id !== productId);
      setProducts(updatedProducts);
      localStorage.setItem('sdq_products', JSON.stringify(updatedProducts));
      alert(`Product "${productName}" has been successfully deleted.`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.sku.trim() || !formData.price || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    // Check for duplicate SKU (except when editing the same product)
    const skuExists = products.some(product => 
      product.sku === formData.sku && 
      (!editingProduct || product.id !== editingProduct.id)
    );

    if (skuExists) {
      alert('A product with this SKU already exists');
      return;
    }

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock) || 0,
      id: editingProduct ? editingProduct.id : Date.now()
    };

    let updatedProducts;

    if (editingProduct) {
      updatedProducts = products.map(p => p.id === editingProduct.id ? productData : p);
      setProducts(updatedProducts);
      alert(`Product "${formData.name}" has been successfully updated.`);
    } else {
      updatedProducts = [...products, productData];
      setProducts(updatedProducts);
      alert(`Product "${formData.name}" has been successfully added.`);
    }

    // Save to localStorage immediately
    localStorage.setItem('sdq_products', JSON.stringify(updatedProducts));
    setIsModalOpen(false);
  };

  // Reset to default products
  const handleResetProducts = () => {
    if (window.confirm('Are you sure you want to reset all products to default? This will remove all custom products.')) {
      setProducts(initialProducts);
      localStorage.setItem('sdq_products', JSON.stringify(initialProducts));
      alert('Products have been reset to default.');
    }
  };

  return (
    <div className="products-manager">
      <div className="manager-header">
        <h2>Products Management</h2>
        <div className="header-actions">
          <button className="reset-btn" onClick={handleResetProducts} title="Reset to default products">
            🔄 Reset
          </button>
          <button className="add-btn" onClick={handleAddProduct}>
            + Add Product
          </button>
        </div>
      </div>

      {/* Debug Info */}
      <div style={{ 
        padding: '1rem', 
        background: '#f8f9fa', 
        border: '1px solid #dee2e6', 
        borderRadius: '4px',
        margin: '1rem 2rem',
        fontSize: '0.8rem',
        color: '#6c757d'
      }}>
        <strong>Debug Info:</strong> Total products: {products.length} | 
        Filtered products: {filteredProducts.length} | 
        Low stock: {products.filter(p => (p.stock || 0) < 10).length}
      </div>

      <div className="products-filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="category-filter"
        >
          <option value="all">All Categories</option>
          {categories.filter(cat => cat !== 'all').map(cat => (
            <option key={cat} value={cat}>
              {(cat || 'Other').replace('-', ' ').toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Fixed Table Structure */}
      <div className="products-table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th className="col-product">PRODUCT</th>
              <th className="col-sku">SKU</th>
              <th className="col-category">CATEGORY</th>
              <th className="col-price">PRICE</th>
              <th className="col-stock">STOCK</th>
              <th className="col-actions">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <tr key={product.id}>
                  <td className="col-product">
                    <div className="product-info">
                      <strong>{product.name}</strong>
                      <small>{product.description || 'No description available'}</small>
                    </div>
                  </td>
                  <td className="col-sku">{product.sku || 'N/A'}</td>
                  <td className="col-category">
                    <span className="category-badge">
                      {(product.category || 'Other').replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="col-price">
                    <strong className="price-value">{formatPrice(product.price || 0)}</strong>
                  </td>
                  <td className="col-stock">
                    <span className={`stock-badge ${(product.stock || 0) < 10 ? 'low' : 'normal'}`}>
                      {product.stock || 0}
                    </span>
                  </td>
                  <td className="col-actions">
                    <div className="actions">
                      <button 
                        className="edit-btn"
                        onClick={() => handleEditProduct(product)}
                      >
                        EDIT
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                      >
                        DELETE
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-products">
                  No products found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Enhanced Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal large-modal">
            <div className="modal-header">
              <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button 
                className="close-btn"
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-group">
                <label htmlFor="name">Product Name *</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter product name"
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sku">SKU *</label>
                  <input
                    type="text"
                    id="sku"
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value.toUpperCase()})}
                    placeholder="e.g., DMM-100"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="price">Price (₹) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    id="price"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="test-equipment">Test Equipment</option>
                    <option value="soldering">Soldering Tools</option>
                    <option value="microcontrollers">Microcontrollers</option>
                    <option value="development-boards">Development Boards</option>
                    <option value="power-supplies">Power Supplies</option>
                    <option value="components">Components</option>
                    <option value="sensors">Sensors</option>
                    <option value="displays">Displays</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="stock">Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    id="stock"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Enter product description"
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="image">Image URL (Optional)</label>
                <input
                  type="url"
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  placeholder="https://example.com/image.jpg"
                />
                {formData.image && (
                  <div className="image-preview">
                    <img 
                      src={formData.image} 
                      alt="Preview" 
                      onError={(e) => {e.target.style.display = 'none'}}
                      style={{maxWidth: '200px', maxHeight: '150px', marginTop: '0.5rem', borderRadius: '4px'}}
                    />
                  </div>
                )}
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsManager;
