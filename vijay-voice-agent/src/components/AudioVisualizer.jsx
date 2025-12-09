import React, { useState, useEffect } from 'react';
import { Mic, Play, Square, Activity, Volume2 } from 'lucide-react';
import { useAgent } from '../context/AgentContext';
import { speakText, simulateIndianProcessing } from '../utils/voiceUtils';

export default function AudioVisualizer({ isPlaying }) {
    // Simulated visualizer bars
    const [bars, setBars] = useState(new Array(20).fill(10));

    useEffect(() => {
        if (!isPlaying) {
            setBars(new Array(20).fill(5));
            return;
        }

        const interval = setInterval(() => {
            setBars(prev => prev.map(() => Math.floor(Math.random() * 40) + 10));
        }, 100);

        return () => clearInterval(interval);
    }, [isPlaying]);

    return (
        <div className="flex items-end justify-center gap-1 h-16 bg-slate-900/5 p-4 rounded-lg">
            {bars.map((height, i) => (
                <div
                    key={i}
                    className="w-2 bg-primary transition-all duration-100 rounded-t"
                    style={{ height: `${height}%`, opacity: isPlaying ? 1 : 0.3 }}
                ></div>
            ))}
        </div>
    );
}
