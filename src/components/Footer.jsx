import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8" style={{ backgroundColor: 'var(--color-secondary)', color: 'white' }}>
            <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4 text-white">Vijay Electronics</h3>
                    <p className="text-gray-400 mb-4">
                        Global leader in CCTV and electronic security solutions.
                        Providing sales, installation, and maintenance across 50+ countries.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><Instagram size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                        <li><Link to="/services" className="hover:text-white">Our Services</Link></li>
                        <li><Link to="/products" className="hover:text-white">Products</Link></li>
                        <li><Link to="/blog" className="hover:text-white">Latest News</Link></li>
                        <li><Link to="/contact" className="hover:text-white">Contact Support</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Contact Info</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-start gap-3">
                            <MapPin size={20} className="shrink-0 mt-1" />
                            <span>123 Tech Park, Electronics City,<br />Unnao, India</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={20} />
                            <span>+91 80900 90051</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={20} />
                            <span>support@vijayelectronics.com</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Newsletter</h4>
                    <p className="text-gray-400 mb-4">Subscribe to get the latest security updates.</p>
                    <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="p-2 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white"
                        />
                        <button className="btn btn-primary w-full">Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="container mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm flex justify-between items-center flex-wrap">
                <p>&copy; {new Date().getFullYear()} Vijay Electronics. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link to="/admin" className="hover:text-white">Admin Login</Link>
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
