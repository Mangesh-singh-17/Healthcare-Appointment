import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ToastContainer } from './components/ToastContainer';
import { Activity } from 'lucide-react';

const Login = lazy(() => import('./pages/auth/Login').then((module) => ({ default: module.Login })));
const Register = lazy(() => import('./pages/auth/Register').then((module) => ({ default: module.Register })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((module) => ({ default: module.PrivacyPolicy })));
const PatientDashboard = lazy(() => import('./pages/patient/Dashboard').then((module) => ({ default: module.PatientDashboard })));
const PatientHistory = lazy(() => import('./pages/patient/History').then((module) => ({ default: module.PatientHistory })));
const BookAppointment = lazy(() => import('./pages/patient/BookAppointment').then((module) => ({ default: module.BookAppointment })));
const DoctorQueue = lazy(() => import('./pages/doctor/Queue').then((module) => ({ default: module.DoctorQueue })));
const DoctorQueuesList = lazy(() => import('./pages/doctor/QueuesList').then((module) => ({ default: module.DoctorQueuesList })));
const DoctorHistory = lazy(() => import('./pages/doctor/History').then((module) => ({ default: module.DoctorHistory })));
const DoctorSettings = lazy(() => import('./pages/doctor/Settings').then((module) => ({ default: module.DoctorSettings })));
const PatientSettings = lazy(() => import('./pages/patient/Settings').then((module) => ({ default: module.PatientSettings })));
const AdminSettings = lazy(() => import('./pages/admin/Settings').then((module) => ({ default: module.AdminSettings })));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard').then((module) => ({ default: module.AdminDashboard })));
const AdminDoctors = lazy(() => import('./pages/admin/Doctors').then((module) => ({ default: module.AdminDoctors })));
const AdminLeaves = lazy(() => import('./pages/admin/Leaves').then((module) => ({ default: module.AdminLeaves })));
const PatientCalendar = lazy(() => import('./pages/patient/CalendarView').then((module) => ({ default: module.PatientCalendar })));
const PatientAppointments = lazy(() => import('./pages/patient/AppointmentsList').then((module) => ({ default: module.PatientAppointments })));

const RootRedirect: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Activity className="h-8 w-8 text-brand-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case 'PATIENT':
      return <Navigate to="/patient" replace />;
    case 'DOCTOR':
      return <Navigate to="/doctor" replace />;
    case 'ADMIN':
      return <Navigate to="/admin" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastContainer />
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Activity className="h-8 w-8 text-brand-500 animate-spin" />
          </div>
        }>
          <Routes>
          {/* Public Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />

          {/* Protected Patient Routes */}
          <Route 
            path="/patient" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <PatientDashboard />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/patient/book" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <BookAppointment />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/patient/history" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <PatientHistory />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/patient/settings" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <PatientSettings />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/patient/calendar" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <PatientCalendar />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/patient/appointments" 
            element={
              <DashboardLayout allowedRoles={['PATIENT']}>
                <PatientAppointments />
              </DashboardLayout>
            } 
          />

          {/* Protected Doctor Routes */}
          <Route 
            path="/doctor" 
            element={
              <DashboardLayout allowedRoles={['DOCTOR']}>
                <DoctorQueue />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/doctor/queues" 
            element={
              <DashboardLayout allowedRoles={['DOCTOR']}>
                <DoctorQueuesList />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/doctor/settings" 
            element={
              <DashboardLayout allowedRoles={['DOCTOR']}>
                <DoctorSettings />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/doctor/history" 
            element={
              <DashboardLayout allowedRoles={['DOCTOR']}>
                <DoctorHistory />
              </DashboardLayout>
            } 
          />

          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <DashboardLayout allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/admin/doctors" 
            element={
              <DashboardLayout allowedRoles={['ADMIN']}>
                <AdminDoctors />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/admin/leaves" 
            element={
              <DashboardLayout allowedRoles={['ADMIN']}>
                <AdminLeaves />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <DashboardLayout allowedRoles={['ADMIN']}>
                <AdminSettings />
              </DashboardLayout>
            } 
          />

          {/* Fallback routes */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
