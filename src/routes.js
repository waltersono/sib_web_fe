import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Dashboard1 from "./pages/dashboards/dashboard_1.page";
import Dashboard2 from "./pages/dashboards/dashboard_2.page";
import UsersIndex from "./pages/administration/users/index.page";
import UsersCreate from "./pages/administration/users/create.page";
import UsersEdit from "./pages/administration/users/edit.page";
import ProjectsIndex from "./pages/administration/projects/index.page";
import ProjectsCreate from "./pages/administration/projects/create.page";
import ProjectsEdit from "./pages/administration/projects/edit.page";
import TeamsIndex from "./pages/administration/teams/index.page";
import TeamsCreate from "./pages/administration/teams/create.page";
import TeamsEdit from "./pages/administration/teams/edit.page";
import TeamUsers from "./pages/administration/teams/team_user.page";
import HouseholdsImport from "./pages/administration/households/import.page";
import HouseholdsIndex from "./pages/administration/households/index.page";
import FormsIndex from "./pages/administration/forms/index.page";
import FormsCreate from "./pages/administration/forms/create.page";
import FormsEdit from "./pages/administration/forms/edit.page";
import FormKeys from "./pages/administration/forms/form_keys.page";
import InstancesIndex from "./pages/data_analysis/instances/index.page";
import InstancesImport from "./pages/data_analysis/instances/import.page";
import InstancesEdit from "./pages/data_analysis/instances/edit.page";
import MigrationExportIndex from "./pages/migration/export.page";
import DuplicateIndex from "./pages/data_analysis/duplicates/index.page";
import PaymentMapsIndex from "./pages/payments/index.page";
import PaymentMapsShow from "./pages/payments/show.page";
import PaymentMapsImportPage from "./pages/payments/import.page";
import LoginPage from "./pages/auth/login.page";
import PaymentAuditPage from "./pages/payments/audit.page";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/auth/login",
        element: <LoginPage />,
      },
      {
        path: "/dashboard_1",
        element: <Dashboard1 />,
      },
      {
        path: "/dashboard_2",
        element: <Dashboard2 />,
      },
      {
        path: "/users",
        element: <UsersIndex />,
      },
      {
        path: "/users/create",
        element: <UsersCreate />,
      },
      {
        path: "/users/edit/:id",
        element: <UsersEdit />,
      },
      {
        path: "/projects",
        element: <ProjectsIndex />,
      },
      {
        path: "/projects/create",
        element: <ProjectsCreate />,
      },
      {
        path: "/projects/edit/:id",
        element: <ProjectsEdit />,
      },
      {
        path: "/teams",
        element: <TeamsIndex />,
      },
      {
        path: "/teams/create",
        element: <TeamsCreate />,
      },
      {
        path: "/teams/edit/:id",
        element: <TeamsEdit />,
      },
      {
        path: "/teams/:id/users",
        element: <TeamUsers />,
      },
      {
        path: "/households",
        element: <HouseholdsIndex />,
      },
      {
        path: "/households/import",
        element: <HouseholdsImport />,
      },
      {
        path: "/forms",
        element: <FormsIndex />,
      },
      {
        path: "/forms/create",
        element: <FormsCreate />,
      },
      {
        path: "/forms/edit/:id",
        element: <FormsEdit />,
      },
      {
        path: "/forms/:id/keys",
        element: <FormKeys />,
      },
      {
        path: "/instances",
        element: <InstancesIndex />,
      },
      {
        path: "/instances/edit/:id",
        element: <InstancesEdit />,
      },
      {
        path: "/instances/import",
        element: <InstancesImport />,
      },
      {
        path: "/migration/export",
        element: <MigrationExportIndex />,
      },
      {
        path: "/duplicates",
        element: <DuplicateIndex />,
      },
      {
        path: "/payment_maps/import",
        element: <PaymentMapsImportPage />,
      },

      {
        path: "/payment_maps",
        element: <PaymentMapsIndex />,
      },
      {
        path: "/payment_maps/show/:payment_map_code",
        element: <PaymentMapsShow />,
      },
      {
        path: "/payment_maps/audit",
        element: <PaymentAuditPage />,
      },
    ],
  },
]);

export default router;
