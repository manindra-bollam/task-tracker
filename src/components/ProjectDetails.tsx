import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockProjects, mockTasks } from "../data/mockData";
import { ArrowLeft, Users, FolderOpen, CheckCircle } from "lucide-react";
import TaskCard from "./TaskCard";

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const project = mockProjects.find((p) => p.id === parseInt(id || "0"));

  if (!project) {
    return (
      <div className="p-8 max-w-6xl">
        <div className="card p-12 text-center">
          <p className="text-gray-500 text-lg">Project not found</p>
          <button
            onClick={() => navigate("/projects")}
            className="btn-primary mt-4"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const projectTasks = mockTasks.filter(
    (task) => task.project.id === project.id,
  );
  const completedTasks = projectTasks.filter((task) => task.status === "Done");

  return (
    <div className="p-8 max-w-6xl">
      <button
        onClick={() => navigate("/projects")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Project Header */}
        <div className="md:col-span-2">
          <div className="card p-6">
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-16 h-16 rounded-lg"
                style={{ backgroundColor: project.color + "20" }}
              ></div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {project.name}
                </h1>
                <p className="text-gray-600 mb-2">{project.description}</p>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded">
                  {project.key}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="card p-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-1">
                Total Tasks
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {projectTasks.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-1">
                Completed
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-600" />
                <p className="text-2xl font-bold text-gray-900">
                  {completedTasks.length}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold uppercase mb-1">
                In Progress
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {projectTasks.filter((t) => t.status === "In Progress").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Project Lead and Team */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={20} />
            Project Lead
          </h3>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
              {project.lead.avatar}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{project.lead.name}</p>
              <p className="text-sm text-gray-600">{project.lead.email}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={20} />
            Team Members ({project.team.length})
          </h3>
          <div className="space-y-3 max-h-40 overflow-y-auto">
            {project.team.map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 text-xs font-bold flex items-center justify-center">
                  {member.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {member.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Tasks */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FolderOpen size={24} />
          Project Tasks ({projectTasks.length})
        </h3>
        {projectTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => navigate(`/tasks/${task.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <p className="text-gray-500 text-lg">
              No tasks assigned to this project yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
