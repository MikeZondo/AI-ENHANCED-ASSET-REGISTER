import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AppLayout from "@/components/Layout/AppLayout";
import MainDashboard from "@/components/Dashboard/MainDashboard";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { BarChart3, QrCode, Shield, Zap, TrendingUp, Database } from "lucide-react";

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('isAuthenticated')) {
      navigate('/login');
    }
  }, [navigate]);
  // Demo modal state
  const [showDemo, setShowDemo] = React.useState(false);
  // Social proof counter state
  const [assetCount, setAssetCount] = React.useState(1000000);
  useEffect(() => {
    let start = 1000000;
    let end = 1200000;
    let duration = 2000;
    let current = start;
    let increment = 1;
    let stepTime = Math.abs(Math.floor(duration / (end - start)));
    const timer = setInterval(() => {
      current += increment;
      setAssetCount(current);
      if (current >= end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, []);

  return (
    <AppLayout
      sidebarExtras={
        <>
          <div className="mb-8">
            <button
              className="w-full text-left font-bold text-blue-700 hover:underline mb-2"
              onClick={() => navigate('/features')}
            >
              Powerful Features
            </button>
          </div>
          <div>
            <button
              className="w-full text-left font-bold text-blue-700 hover:underline mb-2"
              onClick={() => navigate('/asset-dashboard')}
            >
              Asset Management Dashboard
            </button>
          </div>
        </>
      }
    >
      <div className="space-y-8">
        {/* Hero Section */}
        <section className="hero-bg p-8 md:p-16 text-white rounded-3xl shadow-glow">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
                Manage, Track, and Predict: <br />Smarter Assets Starts Here.
              </h2>
              <p className="text-xl text-gray-200 mb-8">
                Transform your asset tracking with intelligent QR codes, automated depreciation, and
                <strong className="text-yellow-300">predictive maintenance</strong> insights powered by AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-xl transition duration-300 transform hover:scale-105"
                  onClick={() => {console.log('User clicked Start Your Free Trial. Initiating sign-up flow...'); navigate('/signup');}}>
                  Start Your Free Trial
                </Button>
                <Button size="lg" className="bg-white hover:bg-gray-100 text-indigo-700 font-bold py-3 px-8 rounded-lg shadow-xl transition duration-300"
                  onClick={() => setShowDemo(true)}>
                  See a Demo
                </Button>
              </div>
              <div className="flex items-center text-sm text-gray-300 mt-6">
                <span className="mr-2 text-yellow-400">⭐</span>
                <span>Trusted by 5,000+ Teams</span> – Managing <strong>{assetCount.toLocaleString()}</strong> Assets Globally.
              </div>
            </div>
            <div className="md:w-1/2">
              <img src={heroDashboard} alt="Asset Management Dashboard Mockup" className="rounded-xl shadow-2xl border-4 border-gray-700" />
            </div>
          </div>
        </section>
        {/* Key Features Section */}
        <section className="py-16 bg-white rounded-3xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
              Core Modules to Optimize Your Operations
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="bg-indigo-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-600">
                <div className="text-indigo-600 text-4xl mb-3">💡</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Predictive Maintenance</h4>
                <p className="text-gray-600">AI-driven alerts on asset health to prevent costly downtime and maximize equipment lifespan.</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-600">
                <div className="text-indigo-600 text-4xl mb-3">📱</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Mobile Tracking & Audits</h4>
                <p className="text-gray-600">Instantly update assets and conduct audits from any device using integrated QR and Barcode scanning.</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-600">
                <div className="text-indigo-600 text-4xl mb-3">💰</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Automated Financials</h4>
                <p className="text-gray-600">Real-time depreciation calculation, customizable ledger integration, and tax compliance reporting.</p>
              </div>
            </div>
          </div>
        </section>
        {/* Demo Modal */}
        {showDemo && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-11/12 max-w-2xl">
              <h4 className="text-xl font-bold mb-4">Watch Our 2-Minute Tour</h4>
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 h-96 mb-4 flex items-center justify-center">
                <p className="text-center p-12 text-gray-500">Video Player Goes Here</p>
              </div>
              <button onClick={() => setShowDemo(false)} className="float-right text-indigo-600 hover:text-indigo-800 font-medium">Close</button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Index;
