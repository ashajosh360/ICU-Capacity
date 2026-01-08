import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import Header from "components/ui/Header";
import NotFound from "pages/NotFound";
import ICUOperationsCommandCenter from "pages/icu-operations-command-center";
import ResourceUtilizationAnalytics from "pages/resource-utilization-analytics";
import CriticalCareMonitoringDashboard from "pages/critical-care-monitoring-dashboard";
import PatientFlowAnalyticsDashboard from "pages/patient-flow-analytics-dashboard";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Header />
        <div className="pt-16 pb-16 md:pb-0 min-h-screen bg-background">
          <RouterRoutes>
            <Route path="/" element={<ICUOperationsCommandCenter />} />
            <Route path="/icu-operations-command-center" element={<ICUOperationsCommandCenter />} />
            <Route path="/resource-utilization-analytics" element={<ResourceUtilizationAnalytics />} />
            <Route path="/critical-care-monitoring-dashboard" element={<CriticalCareMonitoringDashboard />} />
            <Route path="/patient-flow-analytics-dashboard" element={<PatientFlowAnalyticsDashboard />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;