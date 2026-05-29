<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class UnboxInertiaForMobile
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Detect if the incoming request wants JSON (like our React Native fetch/axios requests)
        // and doesn't explicitly come from an Inertia web page window
        if ($request->wantsJson() && !$request->hasHeader('X-Inertia')) {
            
            // Add the header temporarily so the Inertia response engine compiles the page data arrays
            $request->headers->set('X-Inertia', 'true');
            
            $response = $next($request);
            
            // Extract the 'props' array and send it back as clean, raw JSON
            if ($response->isSuccessful() && method_exists($response, 'getData')) {
                $originalData = $response->getData(true);
                return response()->json($originalData['props'] ?? []);
            }
            
            return $response;
        }

        return $next($request);
    }
}