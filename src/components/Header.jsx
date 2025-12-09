import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme } = useApp();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100" style={{ backgroundColor: theme.mode === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)', borderColor: 'var(--color-border)' }}>
            <div className="container flex items-center justify-between h-20">
                <Link to="/" className="text-2xl font-bold flex items-center gap-2 text-primary">
                    <span>Vijay Electronics</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 font-medium">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                    <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
                    <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
                    <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <Link to="/contact" className="btn btn-primary">
                        Get a Quote
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 right-0 bg-surface border-b shadow-lg p-4 flex flex-col gap-4 animate-fade-in" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
                    <Link to="/" className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/about" className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsOpen(false)}>About</Link>
                    <Link to="/services" className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsOpen(false)}>Services</Link>
                    <Link to="/products" className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsOpen(false)}>Products</Link>
                    <Link to="/contact" className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsOpen(false)}>Contact</Link>
                    <Link to="/contact" className="btn btn-primary text-center" onClick={() => setIsOpen(false)}>Get a Quote</Link>
                </div>
            )}
        </header>
    );
}
