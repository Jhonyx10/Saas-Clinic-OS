import { Head, Link } from '@inertiajs/react';

interface Props {
    tenantName: string;
}

export default function Welcome({ tenantName }: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
            <Head title={`Welcome - ${tenantName}`} />

            <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                {/* Background ambient shapes */}
                <div className="absolute top-[0%] left-[10%] w-96 h-96 bg-blue-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
                <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
                <div className="absolute bottom-[0%] left-[30%] w-96 h-96 bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

                {/* Glassmorphic Portal Card */}
                <div className="relative w-full max-w-lg bg-white/40 backdrop-blur-xl border border-white/60 p-10 rounded-3xl shadow-[0_8px_32px_rgba(31,38,135,0.07)] text-center transform transition-all hover:scale-[1.02] duration-300 group">
                    <div className="h-20 w-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto shadow-lg flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                        </svg>
                    </div>

                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
                        {tenantName}
                    </h1>
                    <p className="text-lg text-gray-600 mb-10 font-medium">
                        Your private clinical workspace.
                    </p>

                    <Link
                        href={route('login')}
                        className="inline-flex w-full items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gray-900 hover:bg-gray-800 rounded-xl shadow-[0_4px_14px_0_rgb(0,0,0,39%)] hover:shadow-[0_6px_20px_rgba(0,0,0,23%)] transition-all duration-300"
                    >
                        Access Portal
                    </Link>
                </div>
            </main>

            <footer className="py-6 text-center text-sm font-medium text-gray-500 bg-white/20 backdrop-blur-md border-t border-white/40 z-10 w-full absolute bottom-0">
                Powered by ClinicOS Enterprise
            </footer>
        </div>
    );
}
