import { lazy, Suspense } from 'react';
import { InnerCompassWorkshopPage } from './pages/InnerCompassWorkshopPage';
import { homeSectionOrder, homeSectionPaths, type HomeSectionKey } from './content/pesanCintaHome';
import { PesanCintaHomePage, PesanCintaSectionPage } from './pages/PesanCintaHomePage';

const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((module) => ({ default: module.AdminDashboardPage })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((module) => ({ default: module.AdminLoginPage })));
const InnerCompassEditorPage = lazy(() => import('./pages/admin/InnerCompassEditorPage').then((module) => ({ default: module.InnerCompassEditorPage })));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then((module) => ({ default: module.AdminLayout })));
const RegistrationDetailPage = lazy(() => import('./pages/admin/RegistrationDetailPage').then((module) => ({ default: module.RegistrationDetailPage })));
const RegistrationsPage = lazy(() => import('./pages/admin/RegistrationsPage').then((module) => ({ default: module.RegistrationsPage })));
const WorkshopEditorPage = lazy(() => import('./pages/admin/WorkshopEditorPage').then((module) => ({ default: module.WorkshopEditorPage })));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const UsersPage = lazy(() => import('./pages/admin/UsersPage').then((module) => ({ default: module.UsersPage })));
const TuhanKenapaSayaPage = lazy(() => import('./pages/TuhanKenapaSayaPage').then((module) => ({ default: module.TuhanKenapaSayaPage })));
const DisconnectToReconnectPage = lazy(() => import('./pages/DisconnectToReconnectPage').then((module) => ({ default: module.DisconnectToReconnectPage })));
const WorkshopPublicPage = lazy(() => import('./pages/WorkshopPublicPage').then((module) => ({ default: module.WorkshopPublicPage })));

function getHomeSection(pathname: string): HomeSectionKey | undefined {
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  return homeSectionOrder.find((section) => homeSectionPaths[section] === normalizedPath);
}

function RouteLoader() {
  return <main className="grid min-h-svh place-items-center bg-page-deep text-primary">Loading...</main>;
}

export default function App() {
  if (window.location.pathname === '/admin/login') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminLoginPage />
      </Suspense>
    );
  }

  if (window.location.pathname === '/admin/inner-compass') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminLayout>
          <InnerCompassEditorPage />
        </AdminLayout>
      </Suspense>
    );
  }

  if (window.location.pathname.startsWith('/admin/registrations/')) {
    const registrationId = window.location.pathname.replace('/admin/registrations/', '');
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<RegistrationDetailPage registrationId={registrationId} />} />
      </Suspense>
    );
  }

  if (window.location.pathname === '/admin/registrations') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<RegistrationsPage />} />
      </Suspense>
    );
  }

  if (window.location.pathname === '/admin/users') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<UsersPage />} />
      </Suspense>
    );
  }

  if (window.location.pathname === '/admin/workshops/new') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<WorkshopEditorPage />} />
      </Suspense>
    );
  }

  if (window.location.pathname.startsWith('/admin/workshops/')) {
    const workshopId = window.location.pathname.replace('/admin/workshops/', '');
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<WorkshopEditorPage workshopId={workshopId} />} />
      </Suspense>
    );
  }

  if (window.location.pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AdminDashboardPage page={<DashboardPage />} />
      </Suspense>
    );
  }

  if (window.location.pathname === '/the-inner-compass-workshop') {
    return <InnerCompassWorkshopPage />;
  }

  if (window.location.pathname.replace(/\/$/, '') === '/tuhan-kenapa-saya') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <TuhanKenapaSayaPage />
      </Suspense>
    );
  }

  if (window.location.pathname.replace(/\/$/, '') === '/disconnect-to-reconnect') {
    return (
      <Suspense fallback={<RouteLoader />}>
        <DisconnectToReconnectPage />
      </Suspense>
    );
  }

  if (window.location.pathname.startsWith('/workshops/')) {
    const slug = window.location.pathname.replace('/workshops/', '').replace(/\/$/, '');
    return (
      <Suspense fallback={<RouteLoader />}>
        <WorkshopPublicPage slug={slug} />
      </Suspense>
    );
  }

  const homeSection = getHomeSection(window.location.pathname);
  if (homeSection) {
    return <PesanCintaSectionPage section={homeSection} />;
  }

  return <PesanCintaHomePage />;
}
