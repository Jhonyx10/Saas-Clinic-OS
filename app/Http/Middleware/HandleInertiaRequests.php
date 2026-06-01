<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $hasTenant = app()->bound('currentTenant');

        return [
            ...parent::share($request),
            'auth' => fn () => [
                'user' => $request->user(),
                'canRegister' => $hasTenant ? Route::has('register') : false,
                'canLogin' => $hasTenant ? Route::has('login') : false,
            ],
            'flash' => [
                'message' => $request->session()->get('flash.message'),
                'redirect_url' => $request->session()->get('flash.redirect_url'),
            ],
        ];
    }
}
