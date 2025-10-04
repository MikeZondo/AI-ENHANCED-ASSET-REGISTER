import GetStarted from "./pages/dashboard/GetStarted";
import AssetOverviewDashboard from "./pages/AssetOverviewDashboard";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AssetLifecycle from "./pages/dashboard/AssetLifecycle";
import Features from "./pages/Features";
import AssetDashboard from "./pages/AssetDashboard";
import QRCodeCenter from "./pages/dashboard/QRCodeCenter";
import Finance from "./pages/dashboard/Finance";
import Security from "./pages/dashboard/Security";
import AIInsights from "./pages/dashboard/AIInsights";
import AiInsights from "./pages/AiInsights";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/assets" element={<AssetLifecycle />} />
          <Route path="/dashboard/overview" element={<AssetOverviewDashboard />} />
          <Route path="/features" element={<Features />} />
          <Route path="/asset-dashboard" element={<AssetDashboard />} />
          <Route path="/dashboard/qrcode" element={<QRCodeCenter />} />
          <Route path="/dashboard/finance" element={<Finance />} />
          <Route path="/dashboard/security" element={<Security />} />
          <Route path="/dashboard/ai" element={<AIInsights />} />
          <Route path="/dashboard/get-started" element={<GetStarted />} />
          <Route path="/ai-insights" element={<AiInsights />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
