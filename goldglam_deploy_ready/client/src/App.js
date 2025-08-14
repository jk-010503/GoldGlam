// src/App.js
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Order from './pages/Order';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Testimonials from "./components/Testimonials";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Orders from "./pages/Orders";
function App() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen justify-between">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Landing />
                <Testimonials /> {/* Only on landing page */}
              </>
            }
          />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
