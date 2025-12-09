import React from 'react';
import { useApp } from '../context/AppContext';
import { Check } from 'lucide-react';

export default function About() {
    const { content } = useApp();
    const { about } = content;

    return (
        <div className="animate-fade-in">
            {/* Page Header */}
            <section className="bg-secondary text-white py-20" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">About Us</h1>
                    <p className="text-xl text-gray-300">Leading the way in global security solutions.</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-section">
                <div className="container grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                        <p className="text-lg text-text-light mb-8 leading-relaxed">
                            {about.mission}
                        </p>
                        <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                        <p className="text-text-light mb-6 leading-relaxed">
                            {about.history}
                        </p>

                        <div className="space-y-4">
                            {['ISO 9001 Certified', 'Global Support Network', '24/7 Monitoring Centers'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                        <Check size={14} />
                                    </div>
                                    <span className="font-semibold">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
                            alt="Office"
                            className="rounded-lg shadow-xl"
                        />
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-section bg-surface" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="container">
                    <h2 className="text-3xl font-bold mb-12 text-center">Leadership Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {about.team.map((member, i) => (
                            <div key={i}>
                                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-lg">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                <p className="text-primary font-medium mb-4">{member.role}</p>
                                <p className="text-text-light text-sm">
                                    Dedicated expert with over 15 years of experience in the international security industry.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
