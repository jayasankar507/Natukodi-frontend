import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Dashboard from './pages/admin/Dashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/"                    element={<Home />} />
          <Route path="/login"               element={<Login />} />
          <Route path="/register"            element={<Register />} />
          <Route path="/cart"                element={<Cart />} />
          <Route path="/checkout"            element={<Checkout />} />
          <Route path="/orders"              element={<Orders />} />
          <Route path="/product/:id"         element={<ProductDetail />} />
          <Route path="/admin"               element={<Dashboard />} />
          <Route path="/admin/products"      element={<ManageProducts />} />
          <Route path="/admin/orders"        element={<ManageOrders />} />
          <Route path="/forgot-password"     element={<ForgotPassword />} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;