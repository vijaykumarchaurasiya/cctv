import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { Phone, Clock, Mic, Save, Settings } from 'lucide-react';

export default function AdminBoard() {
    const { settings, updateSettings, addLog } = useAgent();
    // Local state for immediate feedback before saving
    const [localSettings, setLocalSettings] = useState(settings);

    const handleChange = (section, field, value) => {
        if (section === 'root') {
            setLocalSettings(p => ({ ...p, [field]: value }));
        } else {
            setLocalSettings(p => ({
                ...p, [section]: { ...p[section], [field]: value }
            }));
        }
    };

    const saveChanges = () => {
        updateSettings('root', localSettings);
        alert("Settings Saved & AI Retrained!");
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Settings size={28} className="text-primary" /> Configuration Panel
                </h2>
                <button onClick={saveChanges} className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors">
                    <Save size={18} /> Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Left Column: General */}
                <div className="space-y-6">
                    <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-700">
                            <Phone size={18} /> Contact Details
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Phone Number (Virtual)</label>
                                <input
                                    type="text"
                                    value={localSettings.phoneNumber}
                                    onChange={(e) => handleChange('root', 'phoneNumber', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Welcome Message</label>
                                <textarea
                                    rows={3}
                                    value={localSettings.welcomeMessage}
                                    onChange={(e) => handleChange('root', 'welcomeMessage', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1 flex items-center gap-2"><Clock size={14} /> Business Hours</label>
                                <input
                                    type="text"
                                    value={localSettings.businessHours}
                                    onChange={(e) => handleChange('root', 'businessHours', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Voice */}
                <div className="space-y-6">
                    <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-700">
                            <Mic size={18} /> Voice Persona
                        </h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Gender</label>
                                    <select
                                        value={localSettings.voice.gender}
                                        onChange={(e) => handleChange('voice', 'gender', e.target.value)}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                    >
                                        <option>Female</option>
                                        <option>Male</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Emotion</label>
                                    <select
                                        value={localSettings.voice.emotion}
                                        onChange={(e) => handleChange('voice', 'emotion', e.target.value)}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                    >
                                        <option>Friendly</option>
                                        <option>Professional</option>
                                        <option>Urgent</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-1">
                                    <label className="block text-sm font-medium text-slate-500">Hinglish Mix (Hindi/English)</label>
                                    <span className="text-xs font-bold text-primary">{localSettings.voice.languageMix}% Hindi</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={localSettings.voice.languageMix}
                                    onChange={(e) => handleChange('voice', 'languageMix', parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1">Pitch Correction</label>
                                <input
                                    type="range" min="1" max="10"
                                    value={localSettings.voice.pitch}
                                    onChange={(e) => handleChange('voice', 'pitch', parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
