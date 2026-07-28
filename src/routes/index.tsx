import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { RouteFallback } from "@/components/layout/route-fallback";
import { ProtectedRoute } from "@/routes/protected-route";
import { AuthLayout } from "@/pages/auth/auth-layout";
import { LoginPage } from "@/pages/auth/login-page";
import { RegisterPage } from "@/pages/auth/register-page";
import { NotFoundPage } from "@/pages/misc/not-found-page";

const DashboardPage = lazy(() => import("@/pages/dashboard/dashboard-page").then((m) => ({ default: m.DashboardPage })));
const PlannerPage = lazy(() => import("@/pages/planner/planner-page").then((m) => ({ default: m.PlannerPage })));
const RoadmapPage = lazy(() => import("@/pages/roadmap/roadmap-page").then((m) => ({ default: m.RoadmapPage })));
const ProjectsPage = lazy(() => import("@/pages/projects/projects-page").then((m) => ({ default: m.ProjectsPage })));
const TasksPage = lazy(() => import("@/pages/tasks/tasks-page").then((m) => ({ default: m.TasksPage })));
const HabitsPage = lazy(() => import("@/pages/habits/habits-page").then((m) => ({ default: m.HabitsPage })));
const CalendarPage = lazy(() => import("@/pages/calendar/calendar-page").then((m) => ({ default: m.CalendarPage })));
const NotesPage = lazy(() => import("@/pages/notes/notes-page").then((m) => ({ default: m.NotesPage })));
const PortfolioPage = lazy(() => import("@/pages/portfolio/portfolio-page").then((m) => ({ default: m.PortfolioPage })));
const ProfilePage = lazy(() => import("@/pages/profile/profile-page").then((m) => ({ default: m.ProfilePage })));
const SettingsPage = lazy(() => import("@/pages/settings/settings-page").then((m) => ({ default: m.SettingsPage })));

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: withSuspense(<DashboardPage />) },
      { path: "/planner", element: withSuspense(<PlannerPage />) },
      { path: "/roadmap", element: withSuspense(<RoadmapPage />) },
      { path: "/projects", element: withSuspense(<ProjectsPage />) },
      { path: "/tasks", element: withSuspense(<TasksPage />) },
      { path: "/habits", element: withSuspense(<HabitsPage />) },
      { path: "/calendar", element: withSuspense(<CalendarPage />) },
      { path: "/notes", element: withSuspense(<NotesPage />) },
      { path: "/portfolio", element: withSuspense(<PortfolioPage />) },
      { path: "/profile", element: withSuspense(<ProfilePage />) },
      { path: "/settings", element: withSuspense(<SettingsPage />) },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
