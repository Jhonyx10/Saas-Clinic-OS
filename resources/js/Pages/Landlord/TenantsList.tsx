import React from 'react';
import { Head } from '@inertiajs/react';
import LandlordLayout from '@/Layouts/LandlordLayout';

interface Tenant {
    id: number; name: string; subdomain: string; db_name: string; status: string;
    active_subscription?: { status: string; trial_ends_at: string; plan?: { name: string } };
}

export default function TenantsList({ tenants }: { tenants: Tenant[] }) {
    return (
        <LandlordLayout>
            <Head title="Managed Clinics" />
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Clinical Tenant Registry</h2>
                <p className="text-sm text-gray-400">Monitor active distributed system infrastructure databases.</p>
            </div>

            <div className="bg-gray-950 rounded-2xl border border-gray-800 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-800 bg-gray-900/50 text-xs uppercase text-gray-400 tracking-wider">
                            <th className="p-4 font-semibold">Clinic Name</th>
                            <th className="p-4 font-semibold">Workspace Subdomain</th>
                            <th className="p-4 font-semibold">Assigned Database</th>
                            <th className="p-4 font-semibold">Subscription State</th>
                            <th className="p-4 font-semibold">Current Package</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-900 text-sm">
                        {tenants.map(tenant => (
                            <tr key={tenant.id} className="hover:bg-gray-900/20 transition-colors">
                                <td className="p-4 font-bold text-white">{tenant.name}</td>
                                <td className="p-4 text-blue-400 font-mono">http://{tenant.subdomain}.localhost:8000</td>
                                <td className="p-4 text-gray-400 font-mono">{tenant.db_name}</td>
                                <td className="p-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${tenant.active_subscription?.status === 'trialing' ? 'bg-amber-500/10 text-amber-400' : tenant.active_subscription?.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                        {tenant.active_subscription?.status || 'No Subscription'}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-300">{tenant.active_subscription?.plan?.name || 'Unassigned'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </LandlordLayout>
    );
}