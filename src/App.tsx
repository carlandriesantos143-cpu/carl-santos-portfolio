import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const SafeCaseStudyPage = lazy(() =>
  import('./pages/SafeCaseStudyPage').then((m) => ({ default: m.SafeCaseStudyPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const SkillsPage = lazy(() => import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[60vh] max-w-[1152px] items-start bg-[#FFFFFF] px-5 py-16 text-sm text-[#64748B] md:px-8"
    >
      Loading page...
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="work"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <WorkPage />
              </Suspense>
            }
          />
          <Route
            path="work/safe"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <SafeCaseStudyPage />
              </Suspense>
            }
          />
          <Route
            path="work/:slug"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <CaseStudyPage />
              </Suspense>
            }
          />
          <Route
            path="skills"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <SkillsPage />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
