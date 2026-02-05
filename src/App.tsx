import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { TaskHistoryService } from "./services/TaskHistoryService";
import { mockTasks } from "./data/mockData";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";
import TaskDetails from "./components/TaskDetails";
import ProjectManagement from "./components/ProjectManagement";
import ProjectDetails from "./components/ProjectDetails";
import UserManagement from "./components/UserManagement";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import "./index.css";

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto md:ml-64">
        <Routes>
          <Route
            path="/"
            element={<ProtectedRoute element={<Dashboard />} />}
          />
          <Route
            path="/tasks"
            element={<ProtectedRoute element={<TaskList />} />}
          />
          <Route
            path="/tasks/:id"
            element={<ProtectedRoute element={<TaskDetails />} />}
          />
          <Route
            path="/projects"
            element={<ProtectedRoute element={<ProjectManagement />} />}
          />
          <Route
            path="/projects/:id"
            element={<ProtectedRoute element={<ProjectDetails />} />}
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute
                element={<UserManagement />}
                requiredRoles={["Admin", "Manager"]}
              />
            }
          />
          <Route path="/login" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  // Initialize default users in localStorage on first load
  useEffect(() => {
    const users = localStorage.getItem("users");
    if (!users) {
      const defaultUsers = [
        {
          id: "user_admin",
          name: "Admin User",
          email: "admin@taskflow.com",
          password: "password123",
          role: "Admin",
          avatar: "A",
        },
        {
          id: "user_dev1",
          name: "John Developer",
          email: "dev@taskflow.com",
          password: "password123",
          role: "Developer",
          avatar: "JD",
        },
        {
          id: "user_designer",
          name: "Sarah Designer",
          email: "designer@taskflow.com",
          password: "password123",
          role: "Designer",
          avatar: "SD",
        },
        {
          id: "user_manager",
          name: "Mike Manager",
          email: "manager@taskflow.com",
          password: "password123",
          role: "Manager",
          avatar: "MM",
        },
      ];
      localStorage.setItem("users", JSON.stringify(defaultUsers));
    }

    // Initialize task history for all tasks
    mockTasks.forEach((task) => {
      const historyKey = `task_history_${task.id}`;
      if (!localStorage.getItem(historyKey)) {
        // Add initial "created" entry
        TaskHistoryService.addHistoryEntry(
          task.id,
          "user_admin",
          "Admin User",
          "A",
          "created",
          undefined,
          undefined,
          undefined,
        );
      }
    });
  }, []);

  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
};

export default App;
