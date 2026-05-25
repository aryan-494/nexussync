import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { WorkspaceProvider } from "./contexts/WorkspaceContext";

import { ProtectedRoute } from "./routes/ProtectedRoute";

import LandingPage from "./pages/LandingPage";

import WorkspaceListPage from "./pages/WorkspaceListPage";

import { TaskPage } from "./pages/TaskPage";

import { Login } from "./pages/Login";

import { Register } from "./pages/Register";

import { Me } from "./pages/Me";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WorkspaceProvider>
          <Routes>

            {/* LANDING PAGE */}

            <Route
              path="/"
              element={<LandingPage />}
            />

            {/* PUBLIC ROUTES */}

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            {/* PROTECTED ROUTES */}

            <Route
              path="/me"
              element={
                <ProtectedRoute>
                  <Me />
                </ProtectedRoute>
              }
            />

            <Route
              path="/workspaces"
              element={
                <ProtectedRoute>
                  <WorkspaceListPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/w/:slug/tasks"
              element={
                <ProtectedRoute>
                  <TaskPage />
                </ProtectedRoute>
              }
            />

            {/* FALLBACK */}

            <Route
              path="*"
              element={
                <Navigate
                  to="/"
                  replace
                />
              }
            />

          </Routes>
        </WorkspaceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;