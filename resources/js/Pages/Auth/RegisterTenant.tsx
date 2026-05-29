import React, { useState } from "react";
import { useForm, Head } from "@inertiajs/react";
import axios from "axios";

export default function RegisterTenant() {
    // 1. Maintain standard state mapping for input elements
    const { data, setData, errors, setError, clearErrors } = useForm({
        company_name: "",
        subdomain: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    // 2. Track processing status manually since we are using raw Axios
    const [isProcessing, setIsProcessing] = useState(false);

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearErrors();
        setIsProcessing(true);
        
        // Use standard axios to bypass Inertia's SPA routing scope restrictions
        axios.post("/register-company", data)
            .then((response) => {
                if (response.data?.redirect_url) {
                    // Force a hard browser location change to step into the client workspace
                    window.location.href = response.data.redirect_url;
                }
            })
            .catch((error) => {
                setIsProcessing(false);
                
                // Properly map backend Laravel validation arrays directly back into the Inertia error state
                if (error.response?.data?.errors) {
                    const backendErrors = error.response.data.errors;
                    Object.keys(backendErrors).forEach((key) => {
                        setError(key as any, backendErrors[key][0]);
                    });
                } else if (error.response?.data?.message) {
                    // Fallback to capture runtime system connection errors on the name field banner
                    setError("company_name", error.response.data.message);
                }
            });
    };
    
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 px-6">
            <Head title="Register Your Medical Workspace" />

            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                    Clinic OS
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center">
                    Deploy an isolated operations instance for your medical group.
                </p>

                <form onSubmit={submit} className="space-y-4">
                    {/* Company Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Clinic / Hospital Name
                        </label>
                        <input
                            type="text"
                            value={data.company_name}
                            onChange={(e) => setData("company_name", e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                            placeholder="Metro Health Center"
                        />
                        {errors.company_name && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.company_name}
                            </p>
                        )}
                    </div>

                    {/* Subdomain */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Desired Subdomain
                        </label>
                        <div className="flex items-center">
                            <input
                                type="text"
                                value={data.subdomain}
                                onChange={(e) => setData("subdomain", e.target.value)}
                                className="w-full px-3 py-2 border rounded-l-lg dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                                placeholder="metro-health"
                            />
                            <span className="bg-gray-100 dark:bg-gray-600 px-3 py-2 border-y border-r border-gray-300 dark:border-gray-600 rounded-r-lg text-gray-500 dark:text-gray-300 text-sm whitespace-nowrap">
                                .localhost:8000
                            </span>
                        </div>
                        {errors.subdomain && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.subdomain}
                            </p>
                        )}
                    </div>

                    {/* Admin Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Admin Email Address
                        </label>
                        <input
                            type="type"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                            placeholder="admin@metrohealth.com"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData("password", e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) => setData("password_confirmation", e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isProcessing
                            ? "Provisioning Infrastructure..."
                            : "Launch Application Instance"}
                    </button>
                </form>
            </div>
        </div>
    );
}