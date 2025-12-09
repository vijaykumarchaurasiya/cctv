import React, { useState } from 'react';
import { Plus, Trash2, Save, MessageCircle } from 'lucide-react';
import { useAgent } from '../context/AgentContext';

export default function TrainingSection() {
    // In a real app, this would be in context/backend. Using local state for demo.
    const [qas, setQas] = useState([
        { question: 'What is the price of CCTV?', answer: 'Our CCTV kits start at Rs. 8,500.' },
        { question: 'Do you provide installation?', answer: 'Yes, we provide professional installation for a small service fee.' }
    ]);
    const [newQ, setNewQ] = useState('');
    const [newA, setNewA] = useState('');

    const addQA = () => {
        if (!newQ || !newA) return;
        setQas([...qas, { question: newQ, answer: newA }]);
        setNewQ('');
        setNewA('');
    };

    const deleteQA = (index) => {
        setQas(qas.filter((_, i) => i !== index));
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <MessageCircle size={24} className="text-primary" /> Model Training
                    </h2>
                    <p className="text-slate-500 text-sm">Teach your AI agent how to answer specific customer questions.</p>
                </div>
                <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium">
                    <Save size={18} /> Train Model
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Add New */}
                <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                    <h3 className="font-bold mb-4">Add Knowledge</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">User Question</label>
                            <input
                                type="text"
                                placeholder="e.g. Warranty period?"
                                className="w-full p-3 border border-slate-200 rounded focus:border-primary outline-none text-sm"
                                value={newQ}
                                onChange={e => setNewQ(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">AI Answer</label>
                            <textarea
                                rows={4}
                                placeholder="e.g. We offer 1 year warranty."
                                className="w-full p-3 border border-slate-200 rounded focus:border-primary outline-none text-sm"
                                value={newA}
                                onChange={e => setNewA(e.target.value)}
                            ></textarea>
                        </div>
                        <button onClick={addQA} className="w-full bg-slate-900 text-white py-2 rounded hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                            <Plus size={16} /> Add Pair
                        </button>
                    </div>
                </div>

                {/* List */}
                <div className="md:col-span-2 space-y-4">
                    {qas.map((item, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-start group hover:shadow-md transition-all">
                            <div>
                                <p className="font-bold text-slate-800 mb-1">Q: {item.question}</p>
                                <p className="text-slate-600 text-sm">A: {item.answer}</p>
                            </div>
                            <button onClick={() => deleteQA(i)} className="text-slate-300 hover:text-red-500 transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {qas.length === 0 && (
                        <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                            No training data added yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
