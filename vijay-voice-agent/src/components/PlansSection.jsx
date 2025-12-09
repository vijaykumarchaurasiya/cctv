import React from 'react';
import { Check } from 'lucide-react';

export default function PlansSection() {
    const plans = [
        {
            name: 'Basic',
            price: '₹4,999',
            period: '/month',
            features: ['1,000 Calls/month', 'Indian English Accent', 'Standard Support', 'Email Analytics'],
            recommended: false
        },
        {
            name: 'Pro',
            price: '₹14,999',
            period: '/month',
            features: ['5,000 Calls/month', 'Hindi + English Mix', 'Advanced Analytics Dashboard', 'Priority Support', 'Custom Welcome Message'],
            recommended: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            features: ['Unlimited Calls', 'Custom Voice Cloning', 'API Access', 'Dedicated Account Manager', 'On-premise Deployment'],
            recommended: false
        }
    ];

    return (
        <div className="py-12 animate-fade-in">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
                <p className="text-slate-500">Choose the plan that fits your business needs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan, i) => (
                    <div key={i} className={`relative bg-white rounded-2xl shadow-sm border ${plan.recommended ? 'border-primary ring-2 ring-primary ring-opacity-20' : 'border-slate-200'} p-8 flex flex-col`}>
                        {plan.recommended && (
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                Recommended
                            </div>
                        )}

                        <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-baseline mb-6">
                            <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                            <span className="text-slate-500 ml-1">{plan.period}</span>
                        </div>

                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                                    <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                                    {feat}
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-3 rounded-lg font-bold transition-colors ${plan.recommended ? 'bg-primary text-white hover:bg-blue-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                            Get Started
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
