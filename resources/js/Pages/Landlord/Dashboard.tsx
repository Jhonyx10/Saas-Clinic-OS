import React from 'react';
import { Head } from '@inertiajs/react';
import LandlordLayout from '@/Layouts/LandlordLayout';

interface Props {
    stats: { total_clinics: number; active_trials: number; active_paid: number; mrr: number; };
}

export default function Dashboard({ stats }: Props) {
    return (
        <LandlordLayout>
            <Head title="HQ Dashboard" />
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">System Executive Summary</h2>
                <p className="text-sm text-gray-400">Real-time macro platform diagnostics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800">
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Deployments</span>
                    <p className="text-3xl font-black mt-1 text-white">{stats.total_clinics}</p>
                </div>
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800">
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Active Trials</span>
                    <p className="text-3xl font-black mt-1 text-amber-400">{stats.active_trials}</p>
                </div>
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800">
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Paid Workspaces</span>
                    <p className="text-3xl font-black mt-1 text-emerald-400">{stats.active_paid}</p>
                </div>
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800">
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Monthly Recurrent Revenue</span>
                    <p className="text-3xl font-black mt-1 text-blue-400">${stats.mrr.toLocaleString()}</p>
                </div>
            </div>
        </LandlordLayout>
    );
}