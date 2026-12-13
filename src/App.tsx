import { BrowserRouter, Navigate, Route, Routes, type Location } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { PageTransition } from "@/components/ui/page-transition";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { AboutPage } from "@/pages/AboutPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { ReportsPage } from "@/pages/ReportsPage";

function RouteViews({ location }: { location: Location }) {
  return (
    <Routes location={location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/blog" element={<ReportsPage />} />
      <Route path="/reports" element={<Navigate to="/blog" replace />} />

      {/* Legacy static .html route compatibility */}
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
      <Route path="/about.html" element={<Navigate to="/about" replace />} />
      <Route path="/blog.html" element={<Navigate to="/blog" replace />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <Layout>
          <PageTransition
            renderRoute={(loc) => <RouteViews location={loc} />}
          />
        </Layout>
      </BrowserRouter>
    </PortfolioProvider>
  );
}
