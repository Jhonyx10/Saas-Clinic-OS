import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    return (
        <AuthenticatedLayout>

            <div className="py-12 overflow-y-auto">
                <div className="mx-auto max-w-7xl space-y-8 sm:px-6 lg:px-8">
                    {/* Page Header */}
                    <div className="px-4 sm:px-0">
                        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">Account Settings</h1>
                        <p className="mt-2 text-gray-500 dark:text-gray-400">Manage your profile information and security preferences.</p>
                    </div>

                    <div className="grid gap-8">
                        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none sm:rounded-3xl sm:p-10 border border-white dark:border-gray-800 transition-all duration-300">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-2xl"
                            />
                        </div>

                        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none sm:rounded-3xl sm:p-10 border border-white dark:border-gray-800 transition-all duration-300">
                            <UpdatePasswordForm className="max-w-2xl" />
                        </div>

                        <div className="bg-white/5 dark:bg-red-900/5 backdrop-blur-2xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none sm:rounded-3xl sm:p-10 border border-red-100/50 dark:border-red-900/20 transition-all duration-300">
                            <DeleteUserForm className="max-w-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
