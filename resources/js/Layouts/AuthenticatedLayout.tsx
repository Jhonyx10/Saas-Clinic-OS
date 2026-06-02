import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import ThemeToggle from '@/Components/ThemeToggle';
import NavigationLinks from './NavigationLinks';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth?.user;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const getPageTitle = () => {
        const currentRoute = route().current();
        if (!currentRoute) return 'Portal';

        const titles: Record<string, string> = {
            'dashboard': 'Dashboard',
            'profile.edit': 'Profile Settings',
            'tenants.index': 'Tenants',
            'tenant.register': 'Register Tenant',
            'login': 'Login',
            'register': 'Register',
            'staff': 'Staff Management',
            'patients': 'Patient Registry',
            'appointment': 'Appointments',
            'billing': 'Billing & Invoices', // 🧾 Registered Title
            'chat': 'Real-time Chat',       // 💬 Registered Title
        };

        // If the current precise route or its base wildcard exists in the titles map
        if (titles[currentRoute]) return titles[currentRoute];
        
        // Strip out dot notation parameters fallback for secondary controllers
        const baseRoute = currentRoute.split('.')[0];
        if (titles[baseRoute]) return titles[baseRoute];

        return currentRoute
            .split('.')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] dark:bg-[#050505] transition-colors duration-500 overflow-x-hidden font-sans">
            {/* Desktop Sidebar */}
            <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border-r border-gray-100 dark:border-gray-800 hidden lg:flex flex-col z-30 transition-all duration-500 text-gray-900 dark:text-white">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-black text-xl tracking-tighter">C</span>
                        </div>
                        <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white">ClinicOS</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <NavigationLinks />
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 z-40 px-6 py-4 flex items-center justify-between transition-colors duration-500">
                <Link href="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-lg shadow-blue-500/20 flex items-center justify-center">
                        <span className="text-white font-black text-sm tracking-tighter">C</span>
                    </div>
                    <span className="text-lg font-black tracking-tight text-gray-900 dark:text-white">ClinicOS</span>
                </Link>

                <span className="text-lg font-bold text-gray-900 dark:text-white">{getPageTitle()}</span>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-400 active:scale-95 transition-transform"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </header>

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/20 dark:bg-black/60 backdrop-blur-sm z-40 transition-all duration-300"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
            
            <aside className={`lg:hidden fixed left-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 z-50 transform transition-transform duration-500 ease-in-out shadow-2xl ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center">
                            <span className="text-white font-black text-xl tracking-tighter">C</span>
                        </div>
                        <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white">ClinicOS</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <NavigationLinks />
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="transition-all duration-500 lg:ml-64 min-h-screen flex flex-col relative z-10">
                <nav className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 px-8 py-4 flex items-center justify-between gap-6 transition-all duration-500">
                    <div className="hidden lg:flex flex-1">
                        <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
                            {getPageTitle()}
                        </h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 border-r border-gray-100 dark:border-gray-800 pr-6">
                            <ThemeToggle />
                            <button className="p-2 rounded-xl text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 relative group active:scale-95">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900 group-hover:scale-110 transition-transform"></span>
                            </button>
                        </div>

                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
                                    <div className="text-right hidden sm:block">
                                        <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{user?.name}</div>
                                        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold opacity-60">Healthcare Provider</div>
                                    </div>
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 transform group-hover:scale-105 transition-transform duration-300">
                                        {user?.name?.charAt(0)}
                                    </div>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content align="right" contentClasses="py-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl mt-2 w-56">
                                <div className="px-4 py-3 sm:hidden border-b border-gray-100 dark:border-gray-800">
                                    <div className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name}</div>
                                    <div className="text-xs text-gray-500 truncate">{user?.email}</div>
                                </div>
                                <Dropdown.Link href={route('profile.edit')}>Profile Settings</Dropdown.Link>
                                <div className="h-px bg-gray-100 dark:bg-gray-800 my-1" />
                                <Dropdown.Link href={route('logout')} method="post" as="button" className="text-red-500 hover:text-red-600">Log Out</Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </nav>
                
                {header && (
                    <header className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 sticky top-0 lg:top-0 z-20 transition-all duration-500 px-8 py-6">
                        <div className="mx-auto max-w-7xl flex items-center justify-between">
                            <div className="flex-1">
                                {header}
                            </div>
                        </div>
                    </header>
                )}

                <div className="flex-1 px-4 sm:px-8 py-8">
                    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </div>

                <footer className="px-8 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-500">
                    <div className="text-xs text-gray-400 dark:text-gray-600 font-bold uppercase tracking-[0.2em]">
                        ClinicOS Enterprise v2.4
                    </div>
                    <div className="flex items-center gap-6 text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
                        <a href="#" className="hover:text-blue-500 transition-colors">Support</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Security</a>
                    </div>
                </footer>
            </main>
        </div>
    );
}