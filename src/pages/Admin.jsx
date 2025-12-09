import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { Palmtree, Layout as LayoutIcon, Type, Home, Save, LogOut } from 'lucide-react';

export default function Admin() {
    const { theme, updateTheme, content, updateContent } = useApp();
    const [activeTab, setActiveTab] = useState('theme');

    // Local state for forms to avoid excessive re-renders/context updates on every keystroke
    const [themeState, setThemeState] = useState(theme);
    const [contentState, setContentState] = useState(content);

    const handleSave = () => {
        updateTheme(themeState);
        updateContent('home', contentState.home);
        updateContent('about', contentState.about);
        updateContent('contact', contentState.contact);
        alert('Settings Saved Successfully!');
    };

    const handleColorChange = (key, val) => {
        setThemeState(prev => ({
            ...prev,
            colors: { ...prev.colors, [key]: val }
        }));
    };

    return (
        <div className="flex min-h-screen bg-gray-100 text-gray-800">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold">Admin Panel</h1>
                    <p className="text-slate-400 text-sm">Vijay Electronics</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('theme')}
                        className={`w-full flex items-center gap-3 p-3 rounded transition-colors ${activeTab === 'theme' ? 'bg-primary text-white' : 'hover:bg-slate-800'}`}
                    >
                        <Palmtree size={20} /> Theme & Style
                    </button>
                    <button
                        onClick={() => setActiveTab('content')}
                        className={`w-full flex items-center gap-3 p-3 rounded transition-colors ${activeTab === 'content' ? 'bg-primary text-white' : 'hover:bg-slate-800'}`}
                    >
                        <LayoutIcon size={20} /> Page Content
                    </button>
                    <button
                        className={`w-full flex items-center gap-3 p-3 rounded transition-colors hover:bg-slate-800 text-slate-400 cursor-not-allowed`}
                        title="Coming Soon"
                    >
                        <Type size={20} /> Blog Posts
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white mb-4">
                        <Home size={18} /> View Site
                    </Link>
                    <Link to="/" className="flex items-center gap-2 text-red-400 hover:text-red-300">
                        <LogOut size={18} /> Logout
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <header className="bg-white shadow p-4 flex justify-between items-center">
                    <h2 className="text-xl font-semibold capitalize">{activeTab} Settings</h2>
                    <button onClick={handleSave} className="btn btn-primary flex items-center gap-2">
                        <Save size={18} /> Save Changes
                    </button>
                </header>

                <div className="p-8 overflow-y-auto max-h-[calc(100vh-80px)]">

                    {/* THEME TAB */}
                    {activeTab === 'theme' && (
                        <div className="space-y-8 max-w-2xl">
                            <div className="bg-white p-6 rounded shadow">
                                <h3 className="text-lg font-bold mb-4">Color Palette</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {Object.entries(themeState.colors).map(([key, val]) => (
                                        <div key={key}>
                                            <label className="block text-sm font-semibold mb-1 capitalize">{key}</label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="color"
                                                    value={val}
                                                    onChange={(e) => handleColorChange(key, e.target.value)}
                                                    className="w-10 h-10 p-0 border-0 rounded cursor-pointer"
                                                />
                                                <input
                                                    type="text"
                                                    value={val}
                                                    onChange={(e) => handleColorChange(key, e.target.value)}
                                                    className="border p-2 rounded text-sm w-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded shadow">
                                <h3 className="text-lg font-bold mb-4">Theme Mode</h3>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setThemeState(p => ({ ...p, mode: 'light' }))}
                                        className={`p-4 border rounded ${themeState.mode === 'light' ? 'border-primary bg-blue-50' : ''}`}
                                    >
                                        Light Mode
                                    </button>
                                    <button
                                        onClick={() => setThemeState(p => ({ ...p, mode: 'dark' }))}
                                        className={`p-4 border rounded ${themeState.mode === 'dark' ? 'border-primary bg-blue-50' : 'bg-slate-900 text-white'}`}
                                    >
                                        Dark Mode
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CONTENT TAB */}
                    {activeTab === 'content' && (
                        <div className="space-y-8 max-w-3xl">
                            {/* Home Page Edit */}
                            <div className="bg-white p-6 rounded shadow">
                                <h3 className="text-lg font-bold mb-4 border-b pb-2">Home Page - Hero Section</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1">Headline</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={contentState.home.hero.title}
                                            onChange={(e) => setContentState(p => ({
                                                ...p, home: { ...p.home, hero: { ...p.home.hero, title: e.target.value } }
                                            }))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1">Sub-Headline</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={contentState.home.hero.subtitle}
                                            onChange={(e) => setContentState(p => ({
                                                ...p, home: { ...p.home, hero: { ...p.home.hero, subtitle: e.target.value } }
                                            }))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1">CTA Text</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={contentState.home.hero.ctaText}
                                            onChange={(e) => setContentState(p => ({
                                                ...p, home: { ...p.home, hero: { ...p.home.hero, ctaText: e.target.value } }
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info Edit */}
                            <div className="bg-white p-6 rounded shadow">
                                <h3 className="text-lg font-bold mb-4 border-b pb-2">Contact Information</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1">Phone</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={contentState.contact.phone}
                                            onChange={(e) => setContentState(p => ({
                                                ...p, contact: { ...p.contact, phone: e.target.value }
                                            }))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1">Email</label>
                                        <input
                                            type="text"
                                            className="w-full border p-2 rounded"
                                            value={contentState.contact.email}
                                            onChange={(e) => setContentState(p => ({
                                                ...p, contact: { ...p.contact, email: e.target.value }
                                            }))}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
