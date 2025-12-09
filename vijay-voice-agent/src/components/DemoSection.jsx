import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { speakText, simulateIndianProcessing } from '../utils/voiceUtils';
import AudioVisualizer from './AudioVisualizer';
import { Play, Mic, MessageSquare, Activity } from 'lucide-react';

export default function DemoSection() {
    const { settings, addLog } = useAgent();
    const [status, setStatus] = useState('idle'); // idle, listening, speaking
    const [conversation, setConversation] = useState([]);

    const handleAction = async (actionText) => {
        setStatus('speaking');

        // Add User Message
        const newConv = [...conversation, { sender: 'user', text: actionText }];
        setConversation(newConv);

        // Simulate AI Processing Delay
        await new Promise(r => setTimeout(r, 1000));

        // Generate Response
        let responseFull = "";
        if (actionText.includes("Welcome")) responseFull = settings.welcomeMessage;
        else if (actionText.includes("CCTV")) responseFull = "Our 4-channel CCTV kit starts at Rupees 8,500. Installation is separate. Would you like a quote?";
        else if (actionText.includes("Service")) responseFull = "Sure, I can schedule a service visit. Our technician charges are 400 Rupees per visit.";
        else if (actionText.includes("Hindi")) responseFull = "Namaste! Vijay Electronics mein aapka swagat hai. Main apki kya madad kar sakti hu?";
        else responseFull = "I am sorry, I did not understand that.";

        // Apply "Accent" text modifications
        const processedText = simulateIndianProcessing(responseFull, settings.voice.languageMix);

        // Add AI Message
        setConversation(current => [...current, { sender: 'ai', text: processedText }]);

        // Log Call
        addLog({
            id: Date.now(),
            timestamp: new Date().toISOString(),
            duration: '0m 30s',
            number: 'Demo User',
            intent: 'Demo Interaction',
            summary: actionText
        });

        // Speak
        await speakText(processedText, settings.voice);
        setStatus('idle');
    };

    return (
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
            <div className="bg-primary p-4 text-white flex justify-between items-center">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <MessageSquare size={20} /> Live Voice Simulator
                </h3>
                <span className="text-xs bg-white/20 px-2 py-1 rounded">24/7 Active</span>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Controls */}
                <div className="space-y-4">
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-2">Simulate Customer Action</p>

                    <button onClick={() => handleAction("Play Welcome Message")} disabled={status !== 'idle'} className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-primary hover:bg-blue-50 transition-all group text-left">
                        <span className="font-medium text-slate-700">1. "Play Welcome Message"</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white flex items-center justify-center">
                            <Play size={14} fill="currentColor" />
                        </div>
                    </button>

                    <button onClick={() => handleAction("Ask About CCTV Prices")} disabled={status !== 'idle'} className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-primary hover:bg-blue-50 transition-all group text-left">
                        <span className="font-medium text-slate-700">2. "Ask About CCTV Prices"</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white flex items-center justify-center">
                            <Mic size={14} />
                        </div>
                    </button>

                    <button onClick={() => handleAction("Request Service Visit")} disabled={status !== 'idle'} className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-primary hover:bg-blue-50 transition-all group text-left">
                        <span className="font-medium text-slate-700">3. "Request Service Visit"</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white flex items-center justify-center">
                            <Activity size={14} />
                        </div>
                    </button>

                    <button onClick={() => handleAction("Hindi Conversation Demo")} disabled={status !== 'idle'} className="w-full flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-primary hover:bg-blue-50 transition-all group text-left">
                        <span className="font-medium text-slate-700">4. "Hindi Conversation Demo"</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white flex items-center justify-center">
                            <MessageSquare size={14} />
                        </div>
                    </button>

                    <div className="mt-6">
                        <p className="text-sm text-slate-500 mb-2">Live Waveform</p>
                        <AudioVisualizer isPlaying={status === 'speaking'} />
                    </div>
                </div>

                {/* Chat Log */}
                <div className="bg-slate-50 rounded-lg p-4 h-[400px] overflow-y-auto border border-slate-100 flex flex-col gap-4">
                    {conversation.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
                            <Activity size={48} className="mb-4 opacity-50" />
                            <p>Ready to start.</p>
                            <p className="text-sm">Click a button on the left to simulate.</p>
                        </div>
                    )}
                    {conversation.map((msg, i) => (
                        <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-white shadow text-slate-700 rounded-bl-none'}`}>
                                <p className="font-bold text-xs mb-1 opacity-75 uppercase">{msg.sender === 'user' ? 'Customer' : 'AI Agent'}</p>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {status === 'speaking' && (
                        <div className="flex justify-start">
                            <div className="bg-white shadow p-3 rounded-lg rounded-bl-none flex gap-1 items-center">
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150"></span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
