import React from 'react';
import { Calendar, User, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
    {
        id: 1,
        title: "Choosing the Right CCTV for Smart Cities",
        excerpt: "As urban areas grow, the need for intelligent surveillance systems becomes paramount. Learn how AI-integrated CCTV is reshaping city safety.",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
        date: "Dec 10, 2025",
        author: "Vijay Kumar",
        category: "Technology"
    },
    {
        id: 2,
        title: "The Future of AI in Video Surveillance",
        excerpt: "From facial recognition to predictive behavior analysis, Artificial Intelligence is the new frontier in security tech.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        date: "Nov 28, 2025",
        author: "Sarah Lee",
        category: "Innovation"
    },
    {
        id: 3,
        title: "Maintenance Tips for Outdoor Cameras",
        excerpt: "Weather conditions can be tough on your security hardware. Here are essential tips to prolong the life of your outcome cameras.",
        image: "https://images.unsplash.com/photo-1623934360696-6d6368383839?auto=format&fit=crop&q=80&w=800",
        date: "Nov 15, 2025",
        author: "Tech Team",
        category: "Maintenance"
    }
];

export default function Blog() {
    return (
        <div className="animate-fade-in">
            <section className="bg-secondary text-white py-20" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Latest Insights</h1>
                    <p className="text-xl text-gray-300">News and updates from the world of electronic security.</p>
                </div>
            </section>

            <section className="py-section">
                <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 grid grid-cols-1 gap-12">
                        {posts.map(post => (
                            <div key={post.id} className="bg-surface rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                                <img src={post.image} alt={post.title} className="w-full h-64 object-cover" />
                                <div className="p-8">
                                    <div className="flex items-center gap-4 text-sm text-text-light mb-4">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                                        <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-gray-600"><Tag size={12} /> {post.category}</span>
                                    </div>
                                    <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
                                    <p className="text-text-light mb-6 leading-relaxed">{post.excerpt}</p>
                                    <Link to={`/blog/${post.id}`} className="text-primary font-bold hover:underline">Read Article</Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-surface p-6 rounded-lg border border-border shadow-sm" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                            <h3 className="text-xl font-bold mb-4">Search</h3>
                            <input type="text" placeholder="Search articles..." className="w-full p-2 border border-gray-300 rounded focus:border-primary outline-none" />
                        </div>

                        <div className="bg-surface p-6 rounded-lg border border-border shadow-sm" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                            <h3 className="text-xl font-bold mb-4">Categories</h3>
                            <ul className="space-y-2">
                                {['Technology', 'Installation', 'Maintenance', 'Company News', 'Case Studies'].map(cat => (
                                    <li key={cat}><a href="#" className="text-text-light hover:text-primary transition-colors">{cat}</a></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
