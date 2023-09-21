import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/login.page";
import MainLayout from "./layouts/main.layout";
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
import FormsIndex from "./pages/administration/forms/index.page";
import FormsCreate from "./pages/administration/forms/create.page";
import FormsEdit from "./pages/administration/forms/edit.page";
import HouseholdsIndex from "./pages/administration/households/index.page";
import HouseholdsImport from "./pages/administration/households/import.page";
import InstancesIndex from "./pages/data_analysis/instances/index.page";
import InstancesImport from "./pages/data_analysis/instances/import.page";
import InstancesEdit from "./pages/data_analysis/instances/edit.page";
import PaymentMapsIndex from "./pages/payments/index.page";
import PaymentMapsImportPage from "./pages/payments/import.page";
import PaymentMapsShow from "./pages/payments/show.page";
import PaymentAuditPage from "./pages/payments/audit.page";
import DuplicateIndex from "./pages/data_analysis/duplicates/index.page";
import MigrationExportIndex from "./pages/migration/export.page";
import AuthPassword from "./pages/auth/password.page";

function App() {
  return (
    <Routes>
      <Route path="/auth/login" element={<LoginPage />} />

      <Route path="/" element={<MainLayout />}>
        <Route path="/auth/update_password" element={<AuthPassword />} />

        <Route path="/users" element={<UsersIndex />} />
        <Route path="/users/create" element={<UsersCreate />} />
        <Route path="/users/edit/:id" element={<UsersEdit />} />

        <Route path="/projects" element={<ProjectsIndex />} />
        <Route path="/projects/create" element={<ProjectsCreate />} />
        <Route path="/projects/edit/:id" element={<ProjectsEdit />} />

        <Route path="/teams" element={<TeamsIndex />} />
        <Route path="/teams/create" element={<TeamsCreate />} />
        <Route path="/teams/edit/:id" element={<TeamsEdit />} />
        <Route path="/teams/:id/users" element={<TeamUsers />} />

        <Route path="/forms" element={<FormsIndex />} />
        <Route path="/forms/create" element={<FormsCreate />} />
        <Route path="/forms/edit/:id" element={<FormsEdit />} />

        <Route path="/households" element={<HouseholdsIndex />} />
        <Route path="/households/import" element={<HouseholdsImport />} />

        <Route path="/instances" element={<InstancesIndex />} />
        <Route path="/instances/import" element={<InstancesImport />} />
        <Route path="/instances/edit/:id" element={<InstancesEdit />} />

        <Route path="/duplicates" element={<DuplicateIndex />} />

        <Route path="/payment_maps" element={<PaymentMapsIndex />} />
        <Route
          path="/payment_maps/import"
          element={<PaymentMapsImportPage />}
        />
        <Route
          path="/payment_maps/show/:payment_map_code"
          element={<PaymentMapsShow />}
        />
        <Route path="/payment_maps/audit" element={<PaymentAuditPage />} />

        <Route path="/migration/export" element={<MigrationExportIndex />} />
      </Route>
    </Routes>
  );
}

export default App;
