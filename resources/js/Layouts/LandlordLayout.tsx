import React from 'react';
import { Link, usePage, router } from '@inertiajs/react'; // Add router import

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
    const url = usePage().url;

    const handleLogout = () => {
        router.post('/hq-logout');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex font-sans">
            <aside className="w-64 bg-gray-950 border-r border-gray-800 p-6 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-10">
                        <span className="h-4 w-4 rounded-full bg-blue-500 animate-pulse" />
                        <h1 className="text-lg font-black text-white tracking-widest">CLINICOS <span className="text-blue-500">HQ</span></h1>
                    </div>
                    <nav className="space-y-1.5">
                        <Link href="/hq-admin/dashboard" className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${url === '/hq-admin/dashboard' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                            📊 Dashboard Overview
                        </Link>
                        <Link href="/hq-admin/tenants" className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${url === '/hq-admin/tenants' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                            🏥 Managed Clinics
                        </Link>
                        <Link href="/hq-admin/plans" className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${url === '/hq-admin/plans' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}>
                            💳 Subscription Plans
                        </Link>
                    </nav>
                </div>
                
                {/* Logout Button Group at the bottom */}
                <div className="border-t border-gray-900 pt-4 space-y-3">
                    <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                        🚪 Terminate Session
                    </button>
                    <div className="text-xs text-gray-600 px-4">
                        Master Landlord Panel Engine v1.1
                    </div>
                </div>
            </aside>

            <main className="flex-1 p-10 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}