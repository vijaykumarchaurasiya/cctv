import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Filter } from 'lucide-react';

export default function Products() {
    const { products } = useApp();
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="animate-fade-in">
            <section className="bg-secondary text-white py-20" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Products & Destinations</h1>
                    <p className="text-xl text-gray-300">Explore our cutting-edge hardware and global project footprint.</p>
                </div>
            </section>

            <section className="py-section">
                <div className="container">
                    {/* Filter */}
                    <div className="flex flex-wrap gap-4 mb-12 items-center">
                        <div className="flex items-center gap-2 mr-4 font-semibold opacity-70">
                            <Filter size={20} /> Filter:
                        </div>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full font-medium transition-colors ${filter === cat
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                style={{
                                    backgroundColor: filter === cat ? 'var(--color-primary)' : '',
                                    color: filter === cat ? 'white' : ''
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-surface group" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                        {product.category}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                                    <p className="text-text-light mb-4 line-clamp-2">High-performance solution designed for optimal security and reliability in demanding environments.</p>
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                                        <span className="text-2xl font-bold text-primary">{product.price}</span>
                                        <button className="btn btn-outline btn-sm">View Details</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
