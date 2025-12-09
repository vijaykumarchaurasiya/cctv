import React from 'react';
import { Terminal, Copy } from 'lucide-react';

export default function IntegrationSection() {
    return (
        <div className="animate-fade-in max-w-5xl mx-auto space-y-12">
            {/* Intro */}
            <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Integration & Documentation</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">
                    Learn how to connect our Voice Agent to your systems and customize the AI's behavior.
                </p>
            </div>

            {/* API Ref */}
            <div className="bg-slate-900 text-slate-300 rounded-xl overflow-hidden shadow-2xl">
                <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                    <span className="font-mono text-sm font-bold text-green-400">API Reference</span>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded">v1.0.0</span>
                </div>
                <div className="p-8 space-y-8 font-mono text-sm leading-relaxed">

                    {/* Endpoint 1 */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-xs font-bold">POST</span>
                            <span className="text-white">/api/voice/generate</span>
                        </div>
                        <p className="text-slate-500 mb-4 text-xs font-sans">Generates audio from text with specified accent parameters.</p>
                        <div className="bg-black/50 p-4 rounded border border-slate-800 relative group">
                            <pre className="text-blue-300">
                                {`{
  "text": "Welcome to Vijay Electronics",
  "accent": "indian_english",
  "language": "hi_en",
  "voice_profile": "friendly_female"
}`}
                            </pre>
                            <button className="absolute top-2 right-2 p-1 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"><Copy size={14} /></button>
                        </div>
                    </div>

                    {/* Endpoint 2 */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs font-bold">GET</span>
                            <span className="text-white">/api/calls/log</span>
                        </div>
                        <p className="text-slate-500 mb-4 text-xs font-sans">Retrieves call history and analytics.</p>
                    </div>

                </div>
            </div>

            {/* Guides Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Making AI Speak with Indian Accent</h3>
                    <ul className="space-y-4 text-sm text-slate-600">
                        <li className="flex gap-3">
                            <span className="bg-blue-100 text-blue-800 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                            <div>
                                <strong className="block text-slate-800">Phonetic Hints</strong>
                                 Use phonetic spellings for tough words (e.g., "Schedule" -> "Shed-yool").
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-blue-100 text-blue-800 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                            <div>
                                <strong className="block text-slate-800">Regional Vocabulary</strong>
                                Include common words like "kitna", "bhaiya", "sir-ji" for natural feel.
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-blue-100 text-blue-800 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                            <div>
                                <strong className="block text-slate-800">Cultural Context</strong>
                                Reference local locations (Unnao, Kanpur) to ground the AI.
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Prompting Gemini for Voice</h3>
                    <div className="bg-slate-50 p-4 rounded border border-slate-100 text-sm font-mono text-slate-700">
                        "You are a helpful customer service agent for Vijay Electronics in India.
                        Speak in a mix of Hindi and English (Hinglish).
                        Be polite, use 'Ji' when addressing the customer.
                        If asked about price, say 'Price depends on the model, sir'."
                    </div>
                </div>
            </div>
        </div>
    );
}
