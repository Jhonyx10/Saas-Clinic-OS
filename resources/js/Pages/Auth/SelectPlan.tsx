import React, { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import axios from "axios";

interface Plan {
    id: number;
    name: string;
    slug: string;
    description: string;
    interval: string;
    price: number;
    max_users: number;
}

interface Props {
    plans: Plan[];
}

export default function SelectPlan({ plans }: Props) {
    const [isProcessing, setIsProcessing] = useState<string | null>(null);

    const handleSelectPlan = (slug: string) => {
        setIsProcessing(slug);
        
        axios.post("/register/select-plan", { plan_slug: slug })
            .then((response) => {
                if (response.data?.redirect_url) {
                    window.location.href = response.data.redirect_url;
                }
            })
            .catch((err) => {
                setIsProcessing(null);
                alert(err.response?.data?.error || "An error occurred during deployment.");
            });
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 px-6 py-12">
            <Head title="Choose your Clinic Plan" />

            <div className="w-full max-w-4xl">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-2">
                    Activate your 14-Day Free Trial
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-center mb-10 max-w-md mx-auto">
                    Select an operational tier package below to finalize your system deployment. You will not be charged during your trial.
                </p>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {plans.map((plan) => (
                        <div key={plan.slug} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-xs font-semibold rounded-bl-lg">
                                14 Days Free
                            </div>
                            
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{plan.description}</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">${plan.price / 100}</span>
                                    <span className="text-gray-500 text-sm"> / {plan.interval}</span>
                                </div>
                                <ul className="space-y-3 mb-8 text-sm text-gray-600 dark:text-gray-300">
                                    <li className="flex items-center">✓ Up to {plan.max_users} staff members</li>
                                    <li className="flex items-center">✓ Full medical billing engine access</li>
                                    <li className="flex items-center">✓ Completely isolated security perimeter</li>
                                </ul>
                            </div>

                            <button
                                onClick={() => handleSelectPlan(plan.slug)}
                                disabled={isProcessing !== null}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-xl transition-colors text-center"
                            >
                                {isProcessing === plan.slug ? "Provisioning System..." : "Start Trial Context"}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-8">
                    <a href="/register/cancel" className="text-sm text-gray-500 underline hover:text-gray-700 dark:text-gray-400 dark:hover:text-white">
                        ← Cancel and return to registration stage
                    </a>
                </div>
            </div>
        </div>
    );
}