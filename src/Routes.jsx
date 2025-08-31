import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import AuthenticationGuard from "components/ui/AuthenticationGuard";
import NotificationManager from "components/ui/NotificationManager";
import NotFound from "pages/NotFound";
import CalendarView from './pages/calendar-view';
import TimetableManagement from './pages/timetable-management';
import LoginRegisterPage from './pages/login-register';
import Dashboard from './pages/dashboard';
import AIChatCompanion from './pages/ai-chat-companion';
import AttendanceAnalytics from './pages/attendance-analytics';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <NotificationManager>
          <AuthenticationGuard>
            <ScrollToTop />
            <RouterRoutes>
              {/* Define your route here */}
              <Route path="/" element={<AIChatCompanion />} />
              <Route path="/calendar-view" element={<CalendarView />} />
              <Route path="/timetable-management" element={<TimetableManagement />} />
              <Route path="/login-register" element={<LoginRegisterPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ai-chat-companion" element={<AIChatCompanion />} />
              <Route path="/attendance-analytics" element={<AttendanceAnalytics />} />
              <Route path="*" element={<NotFound />} />
            </RouterRoutes>
          </AuthenticationGuard>
        </NotificationManager>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;