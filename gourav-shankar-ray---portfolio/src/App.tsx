/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Home } from './pages/Home';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetail } from './pages/ProjectDetail';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminProjectForm } from './pages/admin/AdminProjectForm';
import { AdminHeroSection } from './pages/admin/AdminHeroSection';
import { AdminImpactMetrics } from './pages/admin/AdminImpactMetrics';
import { AdminContactLeads } from './pages/admin/AdminContactLeads';
import { AdminMediaLibrary } from './pages/admin/AdminMediaLibrary';
import { AdminStorageManager } from './pages/admin/AdminStorageManager';

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="projects/new" element={<AdminProjectForm />} />
            <Route path="projects/:id/edit" element={<AdminProjectForm />} />
            
            <Route path="hero-section" element={<AdminHeroSection />} />
            <Route path="impact-metrics" element={<AdminImpactMetrics />} />
            <Route path="contact-leads" element={<AdminContactLeads />} />
            <Route path="media-library" element={<AdminMediaLibrary />} />
            <Route path="storage" element={<AdminStorageManager />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}


