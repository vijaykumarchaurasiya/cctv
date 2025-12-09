import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe, Shield, Activity, Wrench, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
    Globe: Globe,
    Shield: Shield,
    Wifi: Activity,
    Wrench: Wrench
};

export default function Services() {
    const { content } = useApp();
    const { services } = content.home;

    return (
        <div className="animate-fade-in">
            <section className="bg-secondary text-white py-20" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Our Services</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        End-to-end security solutions for residential, commercial, and industrial clients worldwide.
                    </p>
                </div>
            </section>

            <section className="py-section">
                <div className="container">
                    <div className="grid grid-cols-1 gap-12">
                        {services.map((service, index) => {
                            const Icon = iconMap[service.icon] || Shield;
                            const isEven = index % 2 === 0;
                            return (
                                <div key={service.id} className={`flex flex-col md:flex-row items-center gap-12 ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                                    <div className="flex-1">
                                        <div className="w-16 h-16 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mb-6">
                                            <Icon size={32} color="var(--color-primary)" />
                                        </div>
                                        <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                                        <p className="text-text-light text-lg mb-6 leading-relaxed">
                                            {service.desc} We provide top-tier support and industry-leading technology to ensure your safety. Our team works around the clock to maintain systems.
                                        </p>

                                        <ul className="space-y-3 mb-8">
                                            {['24/7 Support', 'Global Warranty', 'Expert Technicians'].map((feat, i) => (
                                                <li key={i} className="flex items-center gap-3 font-medium">
                                                    <Check size={18} className="text-primary" />
                                                    {feat}
                                                </li>
                                            ))}
                                        </ul>

                                        <Link to="/contact" className="btn btn-outline">Learn More</Link>
                                    </div>
                                    <div className="flex-1">
                                        <img
                                            src={service.image || `https://images.unsplash.com/photo-${1550000000000 + index}?auto=format&fit=crop&q=80&w=800`}
                                            alt={service.title}
                                            className="rounded-xl shadow-lg w-full h-[400px] object-cover"
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
