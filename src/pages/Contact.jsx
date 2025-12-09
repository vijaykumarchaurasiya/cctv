import React from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    const { content } = useApp();
    const { contact } = content;

    return (
        <div className="animate-fade-in">
            <section className="bg-secondary text-white py-20" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Contact Us</h1>
                    <p className="text-xl text-gray-300">Get in touch for quotes, support, or general inquiries.</p>
                </div>
            </section>

            <section className="py-section">
                <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Head Office</h3>
                                    <p className="text-text-light">{contact.address}</p>
                                    <p className="text-sm text-text-light mt-1">Regional Offices: Dubai, Singapore, New York</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Phone Support</h3>
                                    <p className="text-text-light">{contact.phone}</p>
                                    <p className="text-sm text-text-light mt-1">Mon-Fri 9am - 6pm EST</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Email</h3>
                                    <p className="text-text-light">{contact.email}</p>
                                    <p className="text-sm text-text-light mt-1">Response time: 24 hours</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 h-64 bg-gray-200 rounded-lg overflow-hidden">
                            {/* Placeholder Map */}
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                src="https://maps.google.com/maps?q=Unnao&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                title="Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-surface p-8 rounded-2xl shadow-lg border border-border" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                        <h2 className="text-2xl font-bold mb-6">Send Message / Request Quote</h2>
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message Sent (Simulation)"); }}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-text-light">Name</label>
                                    <input type="text" className="p-3 rounded border border-gray-300 focus:border-primary outline-none" placeholder="Your Name" required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-text-light">Email</label>
                                    <input type="email" className="p-3 rounded border border-gray-300 focus:border-primary outline-none" placeholder="your@email.com" required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-text-light">Phone</label>
                                    <input type="tel" className="p-3 rounded border border-gray-300 focus:border-primary outline-none" placeholder="+1..." />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-text-light">Country</label>
                                    <select className="p-3 rounded border border-gray-300 focus:border-primary outline-none">
                                        <option>United States</option>
                                        <option>India</option>
                                        <option>United Kingdom</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-text-light">Subject</label>
                                <select className="p-3 rounded border border-gray-300 focus:border-primary outline-none">
                                    <option>Quote Request</option>
                                    <option>Support Inquiry</option>
                                    <option>General Question</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-text-light">Message</label>
                                <textarea rows="4" className="p-3 rounded border border-border focus:border-primary outline-none" placeholder="Tell us about your project..." required></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary w-full py-4 text-lg">
                                <Send size={18} className="mr-2" /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
