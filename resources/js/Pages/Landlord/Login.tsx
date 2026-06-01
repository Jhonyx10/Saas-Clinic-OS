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
        <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center font-sans p-4">
            <Head title="HQ Portal Login" />

            <div className="w-full max-w-md bg-gray-950 border border-gray-800 p-8 rounded-2xl shadow-xl">
                {/* Branding Accent */}
                <div className="flex items-center gap-3 mb-6 justify-center">
                    <span className="h-4 w-4 rounded-full bg-blue-500 animate-pulse" />
                    <h1 className="text-xl font-black text-white tracking-widest">CLINICOS <span className="text-blue-500">HQ</span></h1>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-lg font-bold text-gray-200">Central Control Plane</h2>
                    <p className="text-xs text-gray-500 mt-1">Authorized platform administrators only.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 text-sm">
                    {/* Email Address */}
                    <div>
                        <label className="block text-xs uppercase font-semibold text-gray-400 mb-1.5">Admin Email</label>
                        <input 
                            type="email" 
                            value={data.email} 
                            onChange={e => setData('email', e.target.value)} 
                            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="admin@clinicos.test" 
                            required 
                            autoFocus
                        />
                        {errors.email && <p className="text-xs text-red-400 mt-1.5 font-medium">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs uppercase font-semibold text-gray-400 mb-1.5">Password</label>
                        <input 
                            type="password" 
                            value={data.password} 
                            onChange={e => setData('password', e.target.value)} 
                            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="••••••••" 
                            required 
                        />
                        {errors.password && <p className="text-xs text-red-400 mt-1.5 font-medium">{errors.password}</p>}
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center gap-2 py-1">
                        <input 
                            type="checkbox" 
                            id="remember" 
                            checked={data.remember} 
                            onChange={e => setData('remember', e.target.checked)} 
                            className="h-4 w-4 bg-gray-900 rounded border-gray-800 accent-blue-500 focus:ring-0 cursor-pointer" 
                        />
                        <label htmlFor="remember" className="text-gray-400 text-xs select-none cursor-pointer">Keep this terminal session active</label>
                    </div>

                    {/* Action Button */}
                    <button 
                        type="submit" 
                        disabled={processing} 
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 py-3 rounded-xl font-bold text-white transition-colors mt-2 shadow-lg shadow-blue-600/10"
                    >
                        {processing ? 'Establishing Link...' : 'Authenticate Operator'}
                    </button>
                </form>
            </div>
        </div>
    );
}