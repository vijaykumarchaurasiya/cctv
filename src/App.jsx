import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Components
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Admin from './pages/Admin';

function App() {
    return (
        <AppProvider>
            <Router>
                <ScrollToTop />
                <div className="min-h-screen bg-bg text-text transition-colors duration-300">
                    <Routes>
                        <Route path="/admin" element={<Admin />} />

                        <Route path="/" element={<Layout />}>
                            <Route index element={<Home />} />
                            <Route path="about" element={<About />} />
                            <Route path="services" element={<Services />} />
                            <Route path="products" element={<Products />} />
                            <Route path="contact" element={<Contact />} />
                            <Route path="blog" element={<Blog />} />
                        </Route>
                    </Routes>
                </div>
            </Router>
        </AppProvider>
    );
}

export default App;
