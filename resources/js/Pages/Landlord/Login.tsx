import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/hq-login');
    };

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 flex items-center justify-center font-sans p-4 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-purple-600/5 blur-[80px] rounded-full" />

            <Head title="HQ Portal Login" />

            <div className="w-full max-w-md relative z-10">
                {/* Brand Logo/Name */}
                <div className="flex flex-col items-center gap-2 mb-10">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-2">
                        <span className="text-white font-black text-xl">C</span>
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tight">CLINICOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">HQ</span></h1>
                    <p className="text-sm text-gray-500 font-medium lowercase tracking-wide italic opacity-80">Central Control Plane</p>
                </div>

                <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800/50 p-8 rounded-3xl shadow-2xl overflow-hidden relative group">
                    {/* Subtle Top Glow */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-white mb-1">Welcome back</h2>
                        <p className="text-sm text-gray-400">Authorized personnel only. Access is monitored.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Address */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Admin Identity</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className={`w-full bg-gray-950/50 border ${errors.email ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                placeholder="admin@clinicos.app"
                                required
                                autoFocus
                            />
                            {errors.email && (
                                <div className="flex items-center gap-2 mt-2 ml-1 text-red-400">
                                    <span className="h-1 w-1 rounded-full bg-red-400" />
                                    <p className="text-xs font-medium">{errors.email}</p>
                                </div>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Access Key</label>
                            </div>
                            <input
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                className={`w-full bg-gray-950/50 border ${errors.password ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                placeholder="••••••••"
                                required
                            />
                            {errors.password && (
                                <div className="flex items-center gap-2 mt-2 ml-1 text-red-400">
                                    <span className="h-1 w-1 rounded-full bg-red-400" />
                                    <p className="text-xs font-medium">{errors.password}</p>
                                </div>
                            )}
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-3 px-1">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    checked={data.remember}
                                    onChange={e => setData('remember', e.target.checked)}
                                    className="peer h-5 w-5 bg-gray-950/50 border border-gray-800 rounded-lg accent-blue-600 focus:ring-0 cursor-pointer appearance-none checked:bg-blue-600 checked:border-blue-600 transition-all"
                                />
                                <svg className="absolute h-3 w-3 text-white left-1 pointer-events-none hidden peer-checked:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <label htmlFor="remember" className="text-gray-400 text-xs font-medium select-none cursor-pointer hover:text-gray-300 transition-colors">Maintain active terminal session</label>
                        </div>

                        {/* Action Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full relative group/btn overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 disabled:from-gray-800 disabled:to-gray-800 py-4 rounded-2xl font-bold text-white transition-all mt-4 flex items-center justify-center gap-3 shadow-xl shadow-blue-900/10"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Establishing Link...</span>
                                </>
                            ) : (
                                <>
                                    <span>Authenticate Operator</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </>
                            )}

                            {/* Inner Shine Effect */}
                            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-full transition-all duration-1000 ease-in-out" />
                        </button>
                    </form>
                </div>

                {/* Security Footer */}
                <div className="mt-8 text-center">
                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2">
                        <span className="h-1 w-8 bg-gray-800 rounded-full" />
                        AES-256 Multi-Factor Encryption
                        <span className="h-1 w-8 bg-gray-800 rounded-full" />
                    </p>
                </div>
            </div>
        </div>
    );
}
