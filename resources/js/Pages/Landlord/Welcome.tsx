import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-[#fafafa] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-slate-900 selection:text-white dark:selection:bg-slate-100 dark:selection:text-slate-900 transition-colors duration-300">
            <Head title="ClinicOS - Modern Healthcare Infrastructure" />

            {/* Elegant Minimal Navigation */}
            <nav className="fixed w-full z-50 top-0 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-6 h-6 bg-slate-900 dark:bg-white rounded-md shadow-sm transition-colors duration-300"></div>
                        ClinicOS
                    </div>
                    <div className="flex items-center gap-8">
                        <Link href={route('landlord.login')} className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                            Log in
                        </Link>
                        <Link href={route('register-company')} className="px-5 py-2 text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-slate-900 dark:focus:ring-white focus:ring-offset-2 dark:focus:ring-offset-slate-950">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Clean Hero Section */}
            <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 mb-8 transition-colors duration-300">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    ClinicOS Platform 1.0 is live
                </div>

                <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1] transition-colors duration-300">
                    Manage your medical practice with clarity.
                </h1>

                <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mb-12 leading-relaxed transition-colors duration-300">
                    A beautiful, cloud-native administration platform perfectly tailored for modern clinics. Secure patient records, streamlined billing, and effortless scheduling.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link href={route('register-company')} className="px-8 py-4 text-base font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-sm hover:bg-slate-800 dark:hover:bg-slate-200 transition-all focus:ring-2 focus:ring-slate-900 dark:focus:ring-white focus:ring-offset-2 dark:focus:ring-offset-slate-950">
                        Start your free trial
                    </Link>
                    <a href="#features" className="px-8 py-4 text-base font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                        View documentation
                    </a>
                </div>

                {/* Conceptual UI Preview */}
                <div className="mt-20 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl shadow-slate-200/50 dark:shadow-none overflow-hidden transform transition-all duration-700 hover:scale-[1.01]">
                    <div className="h-12 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center px-4 gap-2 transition-colors duration-300">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                        </div>
                    </div>
                    <div className="aspect-[16/9] w-full bg-slate-50 dark:bg-[#0a0f1c] flex items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] transition-colors duration-300">
                        <div className="bg-white dark:bg-slate-900 px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
                            <p className="text-slate-400 dark:text-slate-600 font-medium text-sm tracking-wide">Interactive Dashboard Interface</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Minimal Footer */}
            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-12 mt-10 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
                    <p className="text-slate-500 dark:text-slate-600 text-sm">© {new Date().getFullYear()} ClinicOS Enterprise. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
