import { Link } from '@inertiajs/react';

interface NavItem {
    name: string;
    routeName: string;
    icon: React.ReactNode;
}

export default function NavigationLinks() {
    // 🏛️ Core Clinic Management Modules
    const coreItems: NavItem[] = [
        {
            name: 'Dashboard',
            routeName: 'dashboard',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            )
        },
        {
            name: 'Staff Management',
            routeName: 'staff',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
        {
            name: 'Patient Registry',
            routeName: 'patients',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11H6V7h4v4zm6 0h-4V7h4v4zm-6 6H6v-4h4v4zm6 0h-4v-4h4v4zM19 5H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2z" />
                </svg>
            )
        },
        {
            name: 'Appointments',
            routeName: 'appointment',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        },
    ];

    // 💰 Business & Communications Hub (Separated Section)
    const auxiliaryItems: NavItem[] = [
        {
            name: 'Billing & Invoices',
            routeName: 'billing',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        },
        {
            name: 'Real-time Chat',
            routeName: 'chat',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            )
        },
    ];

    // Reusable single link layout render template
    const renderNavLink = (item: NavItem) => {
        const isActive = route().current(item.routeName) || route().current(`${item.routeName}.*`);

        return (
            <Link
                key={item.routeName}
                href={route(item.routeName)}
                className={`flex items-center gap-4 px-12 py-4 w-full transition-all duration-300 group border-r-4 ${
                    isActive 
                        ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-500 shadow-[20px_0_40px_rgba(59,130,246,0.08)]' 
                        : 'bg-transparent border-transparent hover:bg-gray-50/80 dark:hover:bg-gray-800/40'
                }`}
            >
                <div className={`h-9 w-9 flex items-center justify-center rounded-xl transition-all duration-300 shrink-0 ${
                    isActive 
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105' 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}>
                    {item.icon}
                </div>

                <span className={`text-sm font-bold transition-colors duration-300 ${
                    isActive 
                        ? 'text-gray-900 dark:text-white' 
                        : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}>
                    {item.name}
                </span>
            </Link>
        );
    };

    return (
        <div className="py-6 flex flex-col h-full justify-between">
            {/* Top Primary Navigation Block */}
            <div className="space-y-1">
                {coreItems.map(renderNavLink)}
            </div>

            {/* Visual Separator & Secondary Section */}
            <div className="pt-6 border-t border-gray-100 dark:border-gray-800/60">
                {/* Optional Group Title Label */}
                <div className="px-12 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-600">
                        Management Tools
                    </span>
                </div>
                
                <div className="space-y-1">
                    {auxiliaryItems.map(renderNavLink)}
                </div>
            </div>
        </div>
    );
}