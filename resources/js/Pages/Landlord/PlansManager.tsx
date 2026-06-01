import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import LandlordLayout from '@/Layouts/LandlordLayout';

interface Plan {
    id: number; name: string; price: number; max_users: number; max_patients: number; has_realtime_chat: boolean; subscriptions_count: number;
}

export default function PlansManager({ plans }: { plans: Plan[] }) {
    const { data, setData, post, reset, processing } = useForm({
        name: '', description: '', price: '', max_users: '', max_patients: '', has_realtime_chat: false
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/hq-admin/plans', { onSuccess: () => reset() });
    };

    return (
        <LandlordLayout>
            <Head title="Subscription Management" />
            <div className="grid md:grid-cols-3 gap-8 items-start">

                {/* Left Side: Tier Configurator Matrix Table */}
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold text-white mb-6">Active Platform Tiers</h2>
                    <div className="grid gap-4">
                        {plans.map(plan => (
                            <div key={plan.id} className="bg-gray-950 p-5 rounded-2xl border border-gray-800 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-white text-base">{plan.name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Staff Limit: <span className="text-gray-300 font-medium">{plan.max_users}</span> •
                                        Patient Limit: <span className="text-gray-300 font-medium">{plan.max_patients}</span> •
                                        Realtime Chat: <span className="text-gray-300 font-medium">{plan.has_realtime_chat ? 'Yes' : 'No'}</span>
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-black text-blue-400">${plan.price / 100}<span className="text-xs text-gray-500 font-normal">/mo</span></p>
                                    <p className="text-xs text-gray-500 mt-0.5">{plan.subscriptions_count} active accounts</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Create Plan Form Card */}
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800">
                    <h3 className="text-lg font-bold text-white mb-4">Provision New Package</h3>
                    <form onSubmit={submit} className="space-y-4 text-sm">
                        <div>
                            <label className="block text-xs uppercase font-semibold text-gray-400 mb-1">Plan Name</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" placeholder="e.g., Enterprise Medical Center" required />
                        </div>
                        <div>
                            <label className="block text-xs uppercase font-semibold text-gray-400 mb-1">Monthly Cost ($ USD)</label>
                            <input type="number" value={data.price} onChange={e => setData('price', e.target.value)} className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" placeholder="99.00" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs uppercase font-semibold text-gray-400 mb-1">Max Users</label>
                                <input type="number" value={data.max_users} onChange={e => setData('max_users', e.target.value)} className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" placeholder="15" required />
                            </div>
                            <div>
                                <label className="block text-xs uppercase font-semibold text-gray-400 mb-1">Max Patients</label>
                                <input type="number" value={data.max_patients} onChange={e => setData('max_patients', e.target.value)} className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" placeholder="5000" required />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 py-2">
                            <input type="checkbox" id="chat" checked={data.has_realtime_chat} onChange={e => setData('has_realtime_chat', e.target.checked)} className="h-4 w-4 bg-gray-900 rounded border-gray-800 accent-blue-500" />
                            <label htmlFor="chat" className="text-gray-300 font-medium select-none">Enable Real-Time Messaging Feature</label>
                        </div>
                        <button type="submit" disabled={processing} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 py-2.5 rounded-xl font-bold text-white transition-colors">
                            {processing ? 'Saving...' : 'Deploy Plan Blueprint'}
                        </button>
                    </form>
                </div>

            </div>
        </LandlordLayout>
    );
}