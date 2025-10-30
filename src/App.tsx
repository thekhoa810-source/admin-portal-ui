import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNav } from "@/components/layout/TopNav";
import Dashboard from "./pages/Dashboard";
import LiveControl from "./pages/LiveControl";
import FleetManagement from "./pages/FleetManagement";
import AlertsIncidents from "./pages/AlertsIncidents";
import AIIntelligence from "./pages/AIIntelligence";
import CustomerJourney from "./pages/CustomerJourney";
import ContentManagement from "./pages/ContentManagement";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import Maintenance from "./pages/Maintenance";
import Operations from "./pages/Operations";
import Business from "./pages/Business";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import StoreManagement from "./pages/StoreManagement";
import MerchantManagement from "./pages/MerchantManagement";
import ProductCatalog from "./pages/ProductCatalog";
import CampaignManagement from "./pages/CampaignManagement";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Sidebar />
          <TopNav />
          <main className="ml-64 mt-16 p-6">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                
                <Route path="/operations/live" element={<LiveControl />} />
                <Route path="/operations" element={<FleetManagement />} />
                <Route path="/operations/alerts" element={<AlertsIncidents />} />
                
                {/* Business Routes */}
                <Route path="/business/ai" element={<AIIntelligence />} />
                <Route path="/business/customers" element={<CustomerJourney />} />
                <Route path="/business" element={<ContentManagement />} />
                
                {/* Merchant Routes */}
                <Route path="/merchants" element={<MerchantManagement />} />
                <Route path="/merchants/stores" element={<StoreManagement />} />
                <Route path="/merchants/products" element={<ProductCatalog />} />
                <Route path="/merchants/campaigns" element={<CampaignManagement />} />
                
                {/* Other Routes */}
                <Route path="/analytics" element={<AnalyticsDashboard />} />
                <Route path="/maintenance" element={<Maintenance />} />
                <Route path="/settings" element={<Settings />} />
                
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
