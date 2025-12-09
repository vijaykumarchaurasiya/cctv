import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Globe, Shield, Activity, Wrench, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const iconMap = {
    Globe: Globe,
    Shield: Shield,
    Wifi: Activity,
    Wrench: Wrench
};

export default function Home() {
    const { content, products } = useApp();
    const { hero, services, stats } = content.home;

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center text-white">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url(${hero.image})` }}
                />
                <div className="absolute inset-0 bg-black/60 z-10" />

                <div className="container relative z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
                            {hero.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
                            {hero.subtitle}
                        </p>
                        <Link to="/contact" className="btn btn-primary text-lg px-8 py-4">
                            {hero.ctaText} <ArrowRight className="ml-2" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-primary text-white">
                <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="p-4">
                            <div className="text-4xl font-bold mb-2">{stat.value}</div>
                            <div className="text-white/80 uppercase tracking-widest text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-section bg-surface text-text">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Services</h2>
                        <p className="text-text-light max-w-2xl mx-auto">
                            Comprehensive security solutions tailored for international standards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, idx) => {
                            const Icon = iconMap[service.icon] || Shield;
                            return (
                                <motion.div
                                    key={service.id}
                                    whileHover={{ y: -10 }}
                                    className="bg-bg p-8 rounded shadow-sm border border-border hover:shadow-md transition-all"
                                    style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                                >
                                    <div className="w-12 h-12 bg-blue-100 text-primary rounded flex items-center justify-center mb-6">
                                        <Icon size={24} color="var(--color-primary)" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                    <p className="text-text-light">{service.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-section overflow-hidden">
                <div className="container">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
                            <p className="text-text-light">Top-rated surveillance equipment for every need.</p>
                        </div>
                        <Link to="/products" className="text-primary font-semibold flex items-center hover:underline">
                            View All <ArrowRight size={16} className="ml-1" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {products.slice(0, 3).map((product) => (
                            <div key={product.id} className="group cursor-pointer">
                                <div className="overflow-hidden rounded-lg mb-4 h-64 relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="btn bg-white text-black btn-sm">View Details</span>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                                <p className="text-primary font-semibold">{product.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA / Trust */}
            <section className="py-section bg-gray-50 bg-secondary text-white relative isolate" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Secure Your Premises?</h2>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        Get in touch with our expert team for a free consultation and quote. We serve clients globally with 24/7 support.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="btn btn-primary btn-lg">Request Quote</Link>
                        <Link to="/services" className="btn btn-outline border-white text-white hover:bg-white hover:text-black">Explore Services</Link>
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {/* Logos */}
                        {['Sony', 'Hikvision', 'Samsung', 'Bosch'].map((brand, i) => (
                            <div key={i} className="text-white/40 font-bold text-2xl uppercase">{brand}</div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
