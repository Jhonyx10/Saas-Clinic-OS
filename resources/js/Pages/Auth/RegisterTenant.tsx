import React, { useState } from "react";
import { useForm, Head } from "@inertiajs/react";
import axios from "axios";

export default function RegisterTenant() {
    const { data, setData, errors, setError, clearErrors } = useForm({
        company_name: "",
        subdomain: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [isProcessing, setIsProcessing] = useState(false);

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearErrors();
        setIsProcessing(true);

        axios.post("/register-company", data)
            .then((response) => {
                if (response.data?.redirect_url) {
                    window.location.href = response.data.redirect_url;
                }
            })
            .catch((error) => {
                setIsProcessing(false);

                if (error.response?.data?.errors) {
                    const backendErrors = error.response.data.errors;
                    Object.keys(backendErrors).forEach((key) => {
                        setError(key as any, backendErrors[key][0]);
                    });
                } else if (error.response?.data?.message) {
                    setError("company_name", error.response.data.message);
                }
            });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 flex items-center justify-center font-sans p-4 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-purple-600/5 blur-[80px] rounded-full" />

            <Head title="Register Your Medical Workspace" />

            <div className="w-full max-w-xl relative z-10 my-12">
                {/* Brand Logo/Name */}
                <div className="flex flex-col items-center gap-2 mb-10">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-2 transition-transform hover:scale-105 duration-300">
                        <span className="text-white font-black text-xl">C</span>
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tight">CLINICOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">WORKSPACE</span></h1>
                    <p className="text-sm text-gray-500 font-medium lowercase tracking-wide italic opacity-80">Infrastructure Provisioning</p>
                </div>

                <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800/50 p-10 rounded-[2.5rem] shadow-2xl overflow-hidden relative group">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-50" />

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-white mb-2">Create Instance</h2>
                        <p className="text-sm text-gray-400">Deploy an isolated operations instance for your medical group.</p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Company Name */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Clinic / Hospital Name</label>
                                <input
                                    type="text"
                                    value={data.company_name}
                                    onChange={(e) => setData("company_name", e.target.value)}
                                    className={`w-full bg-gray-950/50 border ${errors.company_name ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                    placeholder="Metro Health Center"
                                />
                                {errors.company_name && (
                                    <div className="flex items-center gap-2 mt-2 ml-1 text-red-400">
                                        <span className="h-1 w-1 rounded-full bg-red-400" />
                                        <p className="text-xs font-medium">{errors.company_name}</p>
                                    </div>
                                )}
                            </div>

                            {/* Subdomain */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Desired Subdomain</label>
                                <div className="relative group/subdomain">
                                    <input
                                        type="text"
                                        value={data.subdomain}
                                        onChange={(e) => setData("subdomain", e.target.value)}
                                        className={`w-full bg-gray-950/50 border ${errors.subdomain ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl pl-5 pr-40 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                        placeholder="metro-health"
                                    />
                                    <div className="absolute right-2 top-2 bottom-2 bg-gray-800/80 backdrop-blur px-4 flex items-center rounded-xl text-gray-400 text-xs font-bold border border-gray-700/50">
                                        .localhost:8000
                                    </div>
                                </div>
                                {errors.subdomain && (
                                    <div className="flex items-center gap-2 mt-2 ml-1 text-red-400">
                                        <span className="h-1 w-1 rounded-full bg-red-400" />
                                        <p className="text-xs font-medium">{errors.subdomain}</p>
                                    </div>
                                )}
                            </div>

                            {/* Admin Email */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Admin Email Address</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData("email", e.target.value)}
                                    className={`w-full bg-gray-950/50 border ${errors.email ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                    placeholder="admin@metrohealth.com"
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
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Password</label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                    className={`w-full bg-gray-950/50 border ${errors.password ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]' : 'border-gray-800 focus:border-blue-500'} rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600`}
                                    placeholder="••••••••"
                                />
                                {errors.password && (
                                    <div className="flex items-center gap-2 mt-2 ml-1 text-red-400">
                                        <span className="h-1 w-1 rounded-full bg-red-400" />
                                        <p className="text-xs font-medium">{errors.password}</p>
                                    </div>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Confirm Password</label>
                                <input
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData("password_confirmation", e.target.value)}
                                    className="w-full bg-gray-950/50 border border-gray-800 focus:border-blue-500 rounded-2xl px-5 py-3.5 text-white focus:outline-none transition-all placeholder:text-gray-600"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full relative group/btn overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 disabled:from-gray-800 disabled:to-gray-800 py-5 rounded-[1.5rem] font-bold text-white transition-all mt-6 flex items-center justify-center gap-3 shadow-xl shadow-blue-900/10"
                        >
                            {isProcessing ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span className="tracking-wide">Provisioning Infrastructure...</span>
                                </>
                            ) : (
                                <>
                                    <span className="tracking-wide">Launch Application Instance</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </>
                            )}
                            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-full transition-all duration-1000 ease-in-out" />
                        </button>
                    </form>
                </div>

                <div className="mt-8 text-center pb-12">
                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-3">
                        <span className="h-[1px] w-12 bg-gray-800 rounded-full" />
                        Enterprise Grade Security Standard
                        <span className="h-[1px] w-12 bg-gray-800 rounded-full" />
                    </p>
                </div>
            </div>
        </div>
    );
}
