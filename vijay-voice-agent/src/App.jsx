import React, { useState } from 'react';
import { AgentProvider } from './context/AgentContext';
import DemoSection from './components/DemoSection';
import AdminBoard from './components/AdminBoard';
import TrainingSection from './components/TrainingSection';
import IntegrationSection from './components/IntegrationSection';
import PlansSection from './components/PlansSection';
import { Phone, Layers, PlayCircle, BarChart3, ChevronRight, Menu, X, BookOpen, Code, CreditCard } from 'lucide-react';

export default function App() {
    const [activeTab, setActiveTab] = useState('demo'); // demo, admin, analytics, training, integration, plans
    const [menuOpen, setMenuOpen] = useState(false);

    const NavButton = ({ id, icon: Icon, label }) => (
        <button
            onClick={() => { setActiveTab(id); setMenuOpen(false); }}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === id ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
        >
            <Icon size={20} /> {label}
        </button>
    );

    return (
        <AgentProvider>
            <div className="min-h-screen flex flex-col md:flex-row font-sans">

                {/* Sidebar Navigation */}
                <aside className={`fixed md:relative z-20 bg-slate-900 text-white w-64 h-full md:h-auto min-h-screen transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                    <div className="p-6 border-b border-slate-800">
                        <h1 className="text-xl font-bold leading-tight">Vijay Electronics<br /><span className="text-primary font-normal text-sm">Voice AI Agent</span></h1>
                    </div>

                    <nav className="p-4 space-y-2">
                        <NavButton id="demo" icon={PlayCircle} label="Live Demo" />
                        <NavButton id="admin" icon={Layers} label="Configuration" />
                        <NavButton id="analytics" icon={BarChart3} label="Call Logs" />
                        <NavButton id="training" icon={BookOpen} label="Training" />
                        <NavButton id="integration" icon={Code} label="Integration" />
                        <NavButton id="plans" icon={CreditCard} label="Plans & Pricing" />
                    </nav>

                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-950">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 uppercase">Agent Status</p>
                                <p className="font-bold flex items-center gap-2 text-green-400 text-sm"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Mobile Header */}
                <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
                    <h1 className="font-bold">Vijay Voice AI</h1>
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Main Content Area */}
                <main className="flex-1 bg-slate-50 p-4 md:p-8 overflow-y-auto h-screen">
                    {activeTab === 'demo' && (
                        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
                            <header className="text-center mb-12">
                                <h2 className="text-4xl font-bold mb-4 text-slate-900">AI Voice Agent for Vijay Electronics</h2>
                                <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-6">
                                    Automated 24/7 Customer Service in Indian English & Hindi
                                </p>
                                <div className="flex flex-col items-center gap-2">
                                    <button onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })} className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                                        Test Live Voice Agent
                                    </button>
                                    <p className="font-semibold text-slate-700 mt-2">Call: 8090090051</p>
                                </div>
                            </header>

                            <DemoSection />

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                                {[
                                    { title: 'Indian Accent Voice Generation', desc: 'Authentic Indian English/Hindi speech' },
                                    { title: '24/7 Automated Support', desc: 'Never miss a customer call' },
                                    { title: 'Multi-language AI Responses', desc: 'Natural conversations in Hindi/English' },
                                    { title: 'Call Analytics Dashboard', desc: 'Track all customer interactions' }
                                ].map((feat, i) => (
                                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-center">
                                        <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                                        <p className="text-sm text-slate-500">{feat.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'admin' && (
                        <div className="max-w-5xl mx-auto animate-fade-in">
                            <AdminBoard />
                        </div>
                    )}

                    {activeTab === 'analytics' && (
                        <div className="max-w-5xl mx-auto animate-fade-in">
                            <h2 className="text-2xl font-bold mb-6">Call Logs</h2>
                            <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 border-b border-slate-200">
                                        <tr>
                                            <th className="p-4 font-semibold text-slate-600">Time</th>
                                            <th className="p-4 font-semibold text-slate-600">Caller</th>
                                            <th className="p-4 font-semibold text-slate-600">Duration</th>
                                            <th className="p-4 font-semibold text-slate-600">Intent</th>
                                            <th className="p-4 font-semibold text-slate-600">Summary</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[1, 2, 3].map((_, i) => (
                                            <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                                                <td className="p-4 text-slate-500 text-sm">Today, 10:3{i} AM</td>
                                                <td className="p-4 font-medium">+91 98765 4321{i}</td>
                                                <td className="p-4 text-slate-500 text-sm">1m 2{i}s</td>
                                                <td className="p-4"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold uppercase">Inquiry</span></td>
                                                <td className="p-4 text-slate-500 text-sm truncate max-w-xs">Customer asked about battery...</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'training' && <TrainingSection />}

                    {activeTab === 'integration' && <IntegrationSection />}

                    {activeTab === 'plans' && <PlansSection />}
                </main>
            </div>
        </AgentProvider>
    );
}
