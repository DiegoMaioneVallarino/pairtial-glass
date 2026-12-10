
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { ActivityExplorerPage } from "../pages/ActivityExplorerPage";
import { CreativeSpace } from "../features/lucid/CreativeSpace";
import { AppShell } from "../components/layout/AppShell";

import { DashboardPage } from "../pages/DashboardPage";
import { GoalsPage } from "../pages/GoalsPage";
import { CalendarPage } from "../pages/CalendarPage";
import { HabitsPage } from "../pages/HabitsPage";
import { TasksPage } from "../pages/TasksPage";

import { IntelligenceCenterPage } from "../pages/IntelligenceCenterPage";
import { DiscoveryPage } from "../pages/DiscoveryPage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { NestedProjectPage } from "../pages/NestedProjectPage";

import { ProgressPage } from "../pages/ProgressPage";
import { StatisticsPage } from "../pages/StatisticsPage";

import { FinancesPage } from "../pages/FinancesPage";
import { AcademyPage } from "../pages/AcademyPage";
import { CoursePage } from "../pages/CoursePage";
import { PlannerPage } from "../pages/PlannerPage";

import {
  SenseBubble,
} from "../features/sense/components/SenseBubble";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="intelligence" element={<IntelligenceCenterPage />} />
          <Route path="discovery" element={<DiscoveryPage />} />
          <Route path="playground" element={<CreativeSpace space="playground" />} />
          <Route path="gallery" element={<CreativeSpace space="gallery" />} />
          <Route path="library" element={<CreativeSpace space="library" />} />
          <Route path="developer-tools" element={<CreativeSpace space="developer" />} />
          <Route path="activity-explorer" element={<ActivityExplorerPage />} />
          {/* Dashboard */}
          <Route
            path="/"
            element={<DashboardPage />}
          />

          {/* Productividad */}
          <Route
            path="goals"
            element={<GoalsPage />}
          />

          <Route
            path="calendar"
            element={<CalendarPage />}
          />

          <Route
            path="habits"
            element={<HabitsPage />}
          />

          <Route
            path="tasks"
            element={<TasksPage />}
          />

          {/* Proyectos */}
          <Route
            path="projects"
            element={<ProjectsPage />}
          />

          <Route
            path="projects/:projectId"
            element={<ProjectDetailPage />}
          />

          <Route path="projects/:projectId/modules/:moduleId" element={<NestedProjectPage />}/>

          {/* Progreso y estadísticas */}
          <Route
            path="progress"
            element={<ProgressPage />}
          />

          <Route
            path="statistics"
            element={<StatisticsPage />}
          />

          {/* Finanzas */}
          <Route
            path="finances"
            element={<FinancesPage />}
          />

          {/* Planeación */}
          <Route
            path="planner"
            element={<PlannerPage />}
          />

          {/* Academia */}
          <Route
            path="academy"
            element={<AcademyPage />}
          />

          <Route
            path="academy/:courseId"
            element={<CoursePage />}
          />
        </Route>
      </Routes>

      {/* Silvana Sense: interfaz global */}
      <SenseBubble />
    </BrowserRouter>
  );
}
