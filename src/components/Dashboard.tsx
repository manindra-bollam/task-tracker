import React from "react";
import { mockTasks, mockProjects, mockUsers } from "../data/mockData";
import { TrendingUp, Users, CheckCircle, AlertCircle } from "lucide-react";
import TaskCard from "./TaskCard";

const Dashboard: React.FC = () => {
  const openTasks = mockTasks.filter((t) => t.status === "TODO").length;
  const inProgress = mockTasks.filter((t) => t.status === "In Progress").length;
  const done = mockTasks.filter((t) => t.status === "Done").length;

  const stats = [
    {
      label: "Total Tasks",
      value: mockTasks.length,
      icon: CheckCircle,
      color: "text-blue-600",
    },
    {
      label: "Open",
      value: openTasks,
      icon: AlertCircle,
      color: "text-orange-600",
    },
    {
      label: "In Progress",
      value: inProgress,
      icon: TrendingUp,
      color: "text-yellow-600",
    },
    {
      label: "Completed",
      value: done,
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Welcome back! Here's your project overview.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <Icon className={`${stat.color} opacity-20`} size={40} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Tasks</h2>
              <a
                href="/tasks"
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                View All
              </a>
            </div>
            <div className="space-y-3">
              {mockTasks.slice(0, 5).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Active Projects
            </h3>
            <div className="space-y-3">
              {mockProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: project.color }}
                    ></div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {project.name}
                      </p>
                      <p className="text-xs text-gray-500">{project.key}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users size={20} /> Team
            </h3>
            <div className="space-y-3">
              {mockUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    {user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
