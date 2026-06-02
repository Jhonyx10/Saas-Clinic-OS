import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import axios from "axios";

interface Plan {
    id: number;
    name: string;
    slug: string;
    description: string;
    interval: string;
    price: number;
    max_users: number;
}

interface Props {
    plans: Plan[];
}

export default function SelectPlan({ plans }: Props) {
    const [isProcessing, setIsProcessing] = useState<string | null>(null);

    const handleSelectPlan = (slug: string) => {
        setIsProcessing(slug);

        axios.post("/register/select-plan", { plan_slug: slug })
            .then((response) => {
                if (response.data?.redirect_url) {
                    window.location.href = response.data.redirect_url;
                }
            })
            .catch((err) => {
                setIsProcessing(null);
                alert(err.response?.data?.error || "An error occurred during deployment.");
            });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 flex items-center justify-center font-sans p-4 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-purple-600/5 blur-[80px] rounded-full" />

            <Head title="Choose your Clinic Plan" />

            <div className="w-full max-w-5xl relative z-10 py-12">
                {/* Progress Header */}
                <div className="flex flex-col items-center mb-16">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white text-xs font-bold ring-4 ring-blue-600/20">1</div>
                        <div className="h-px w-12 bg-blue-600/50" />
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white text-xs font-bold ring-4 ring-blue-600/20 animate-pulse">2</div>
                        <div className="h-px w-12 bg-gray-800" />
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-900 text-gray-600 text-xs font-bold border border-gray-800">3</div>
                    </div>
                    <h1 className="text-4xl font-black text-white text-center mb-4 tracking-tight">Activate your 14-Day <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Free Trial</span></h1>
                    <p className="text-gray-400 text-center max-w-lg mx-auto text-lg">
                        Select an operational tier package below to finalize your system deployment. No charges during trial.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch relative">
                    {plans.map((plan) => (
                        <div
                            key={plan.slug}
                            className="group bg-gray-900/40 backdrop-blur-xl border border-gray-800/50 p-10 rounded-[2.5rem] shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-500 hover:border-blue-500/30 hover:bg-gray-900/60"
                        >
                            {/* Premium Glow Effect on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="absolute top-6 right-6">
                                <span className="bg-blue-600/10 text-blue-400 border border-blue-500/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full">
                                    14 Days Free
                                </span>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">{plan.name}</h3>
                                <p className="text-sm text-gray-500 mb-8 leading-relaxed font-medium">{plan.description}</p>

                                <div className="mb-8 flex items-baseline gap-1">
                                    <span className="text-5xl font-black text-white">${plan.price / 100}</span>
                                    <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">/ {plan.interval}</span>
                                </div>

                                <div className="space-y-4 mb-10">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Core Infrastructure Features</p>
                                    <ul className="space-y-4">
                                        <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                                            <div className="h-5 w-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-[10px]">✓</div>
                                            Up to {plan.max_users} medical staff members
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                                            <div className="h-5 w-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-[10px]">✓</div>
                                            Full financial billing engine access
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                                            <div className="h-5 w-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-[10px]">✓</div>
                                            Completely isolated security perimeter
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <button
                                onClick={() => handleSelectPlan(plan.slug)}
                                disabled={isProcessing !== null}
                                className="w-full relative group/btn overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 disabled:from-gray-800 disabled:to-gray-800 py-5 rounded-[1.5rem] font-bold text-white transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-900/10 mt-auto"
                            >
                                {isProcessing === plan.slug ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Deploying System...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Start Trial Context</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </>
                                )}
                                <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-full transition-all duration-1000 ease-in-out" />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="/register/cancel" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-colors group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        REVERT TO REGISTRATION STAGE
                    </a>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Secure Stripe Integration</p>
                    <div className="flex items-center gap-4">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Infrastructure Status: Global Ready</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
