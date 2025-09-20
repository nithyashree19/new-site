import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Products from '../pages/Products.jsx';
import Cart from '../pages/Cart.jsx';

const Layout = ({ children }) => {
  return (
    <div>
      <a href="#main" className="skip-link">Skip to content</a>
      <nav className="top-nav" role="navigation" aria-label="Main navigation">
        <div className="brand"><Link to="/">SDQ Electronics</Link></div>
        <div className="links" role="menubar">
          <Link role="menuitem" to="/products">Products</Link>
          <Link role="menuitem" to="/cart">Cart</Link>
        </div>
      </nav>
      <main id="main" className="main-area" role="main">{children}</main>
      <footer className="footer" role="contentinfo">&copy; {new Date().getFullYear()} SDQ Electronics</footer>
    </div>
  );
};

const AppRouter = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/products" element={<Layout><Products /></Layout>} />
      <Route path="/cart" element={<Layout><Cart /></Layout>} />
      <Route path="*" element={<Layout><div style={{padding:'2rem'}}><h2>Not Found</h2><p>The page you are looking for does not exist.</p><Link to="/" className="link">Go Home</Link></div></Layout>} />
    </Routes>
  </Router>
);

export default AppRouter;
