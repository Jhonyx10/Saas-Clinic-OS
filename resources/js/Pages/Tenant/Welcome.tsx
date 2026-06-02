import { Head, Link } from '@inertiajs/react';

interface Props {
    tenantName: string;
}

export default function Welcome({ tenantName }: Props) {
    return (
        <div className="min-h-screen bg-[#fdfdff] flex flex-col justify-between selection:bg-blue-500 selection:text-white relative overflow-hidden font-sans">
            <Head title={`Welcome - ${tenantName}`} />

            {/* Background ambient accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-100/40 blur-[120px] rounded-full mix-blend-multiply" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-100/40 blur-[120px] rounded-full mix-blend-multiply" />
            <div className="absolute top-[20%] right-[20%] w-[40%] h-[40%] bg-purple-50/40 blur-[100px] rounded-full mix-blend-multiply transition-all duration-1000 animate-pulse" />

            <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="relative w-full max-w-xl">
                    {/* Floating Brand Icon */}
                    <div className="flex justify-center mb-12">
                        <div className="h-24 w-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2rem] shadow-2xl shadow-blue-500/30 flex items-center justify-center transform transition-transform hover:rotate-12 duration-500 group">
                            <svg className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                        </div>
                    </div>

                    {/* Glassmorphic Portal Card */}
                    <div className="bg-white/60 backdrop-blur-3xl border border-white p-12 rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.04)] text-center relative overflow-hidden group">
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-500 opacity-20" />

                        <div className="relative z-10">
                            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 bg-blue-50 rounded-full border border-blue-100">
                                Authorized Instance
                            </span>

                            <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tighter">
                                {tenantName}
                            </h1>
                            <p className="text-xl text-gray-500 mb-12 font-medium leading-relaxed max-w-sm mx-auto">
                                Welcome to your high-performance <span className="text-gray-900 font-bold">clinical operations</span> workspace.
                            </p>

                            <Link
                                href={route('login')}
                                className="group/btn relative w-full inline-flex items-center justify-center px-10 py-5 text-lg font-black text-white overflow-hidden rounded-[2rem] transition-all duration-500"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 group-hover/btn:from-blue-600 group-hover/btn:to-indigo-700 transition-all duration-500" />
                                <span className="relative z-10 tracking-wide uppercase flex items-center gap-3">
                                    Access Portal
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                                <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover/btn:left-full transition-all duration-1000" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 italic">HIPAA READY</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-indigo-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 italic">AES-256</span>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-8 text-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 bg-white/40 backdrop-blur-md border-t border-white/40 z-20 w-full">
                Operations Powered by <span className="text-gray-900">ClinicOS Enterprise</span>
            </footer>
        </div>
    );
}
