import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import ThemeToggle from '@/Components/ThemeToggle';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#fdfdff] dark:bg-[#050505] pt-6 sm:justify-center sm:pt-0 relative overflow-hidden font-sans transition-colors duration-500">
            {/* Background ambient accents */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100/50 dark:bg-blue-900/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-50/50 dark:bg-indigo-900/10 blur-[120px] rounded-full" />

            <div className="absolute top-8 right-8 z-50">
                <ThemeToggle />
            </div>

            <div className="relative z-10 flex flex-col items-center w-full px-4 sm:px-0">
                <Link href="/" className="mb-8 transform transition-transform hover:scale-110 duration-300">
                    <div className="h-20 w-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-xl shadow-blue-500/20 flex items-center justify-center">
                        <span className="text-white font-black text-2xl tracking-tighter">C</span>
                    </div>
                </Link>

                <div className="w-full sm:max-w-xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl border border-white dark:border-gray-800 px-10 py-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:rounded-[3rem] relative overflow-hidden group transition-all duration-500">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-500 opacity-20 group-hover:opacity-100 transition-opacity duration-700" />
                    {children}
                </div>

                <footer className="mt-8 text-xs text-gray-400 font-bold uppercase tracking-[0.2em]">
                    Powered by ClinicOS Enterprise
                </footer>
            </div>
        </div>
    );
}
