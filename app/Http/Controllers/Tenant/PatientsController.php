<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PatientsController extends Controller
{
    public function index()
    {
        return Inertia::render('Tenant/Patients/Index');
    }
}
