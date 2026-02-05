import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockTasks } from "../data/mockData";
import { useAuth } from "../contexts/AuthContext";
import { TaskHistoryService } from "../services/TaskHistoryService";
import {
  ArrowLeft,
  Flag,
  Calendar,
  MessageSquare,
  Edit2,
  Trash2,
  X,
  History,
  Clock,
} from "lucide-react";

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const task = mockTasks.find((t) => t.id === parseInt(id || "0"));
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editedTask, setEditedTask] = useState(
    task
      ? {
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
        }
      : null,
  );

  // Comments state
  interface CommentItem {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    text: string;
    timestamp: string;
  }

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (!task) return;
    try {
      const raw = localStorage.getItem(`task_comments_${task.id}`);
      const parsed = raw ? JSON.parse(raw) : [];
      setComments(parsed);
    } catch (e) {
      setComments([]);
    }
  }, [task?.id]);

  const addComment = () => {
    if (!task || !newComment.trim()) return;
    const comment: CommentItem = {
      id: `c_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      userId: user?.id || "anonymous",
      userName: user?.name || "Anonymous",
      userAvatar: user?.avatar || "A",
      text: newComment.trim(),
      timestamp: new Date().toISOString(),
    };
    const updated = [comment, ...comments];
    setComments(updated);
    try {
      localStorage.setItem(`task_comments_${task.id}`, JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
    // update in-memory task comment count for immediate UI feedback
    try {
      // @ts-ignore - mutate mockTasks for current session
      task.comments = (task.comments || 0) + 1;
    } catch (e) {}

    // record in history
    if (user) {
      TaskHistoryService.addHistoryEntry(
        task.id,
        user.id,
        user.name,
        user.avatar,
        "commented",
        undefined,
        undefined,
        undefined,
      );
    }

    setNewComment("");
  };

  // Get task history
  const taskHistory = useMemo(
    () => (task ? TaskHistoryService.getFormattedHistory(task.id) : []),
    [task?.id],
  );
  if (!task) {
    return (
      <div className="p-8 max-w-6xl">
        <div className="card p-12 text-center">
          <p className="text-gray-500 text-lg">Task not found</p>
          <button
            onClick={() => navigate("/tasks")}
            className="btn-primary mt-4"
          >
            Back to Tasks
          </button>
        </div>
      </div>
    );
  }

  const priorityColors = {
    Critical: "text-red-600 bg-red-50",
    High: "text-orange-600 bg-orange-50",
    Medium: "text-yellow-600 bg-yellow-50",
    Low: "text-green-600 bg-green-50",
  };

  const statusColors = {
    TODO: "bg-gray-100 text-gray-800",
    "In Progress": "bg-blue-100 text-blue-800",
    "In Review": "bg-purple-100 text-purple-800",
    Done: "bg-green-100 text-green-800",
  };

  return (
    <div className="p-8 max-w-4xl">
      <button
        onClick={() => navigate("/tasks")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Tasks
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900 pr-4">
                  {task.title}
                </h1>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit2 size={20} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} className="text-red-600" />
                  </button>
                </div>
              </div>
              <p className="text-gray-500">
                {task.project.key}-{task.id}
              </p>
            </div>

            <div className="mb-8 pb-8 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {task.description}
              </p>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare size={20} />
                Comments ({comments.length || task.comments || 0})
              </h2>

              <div className="space-y-4">
                <div>
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <div className="flex justify-end mt-2">
                    <button onClick={addComment} className="btn-primary">
                      Add Comment
                    </button>
                  </div>
                </div>

                {comments.length === 0 ? (
                  <div className="bg-gray-50 p-4 rounded-lg text-center text-gray-500">
                    <p>No comments yet. Be the first to comment!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {comments.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 bg-white rounded shadow-sm"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 text-xs font-bold flex items-center justify-center">
                            {c.userAvatar}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {c.userName}
                            </p>
                            <p className="text-sm text-gray-700 mt-1">
                              {c.text}
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                              {new Date(c.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Status
            </label>
            <select
              defaultValue={task.status}
              className={`w-full mt-2 px-3 py-2 rounded-lg font-medium text-sm focus:outline-none focus:border-blue-600 border ${statusColors[task.status]}`}
            >
              {["TODO", "In Progress", "In Review", "Done"].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Priority
            </label>
            <div
              className={`mt-2 px-3 py-2 rounded-lg font-medium text-sm flex items-center gap-2 ${priorityColors[task.priority]}`}
            >
              <Flag size={16} />
              {task.priority}
            </div>
          </div>

          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Due Date
            </label>
            <div className="mt-2 flex items-center gap-2 text-gray-900 font-medium">
              <Calendar size={16} />
              {new Date(task.dueDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>

          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Assignee
            </label>
            <div className="mt-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                {task.assignee.avatar}
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {task.assignee.name}
                </p>
                <p className="text-xs text-gray-500">{task.assignee.email}</p>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Project
            </label>
            <div className="mt-3 flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: task.project.color }}
              ></div>
              <div>
                <p className="font-medium text-gray-900 text-sm">
                  {task.project.name}
                </p>
                <p className="text-xs text-gray-500">{task.project.key}</p>
              </div>
            </div>
          </div>

          {task.labels.length > 0 && (
            <div className="card p-4">
              <label className="text-xs font-semibold text-gray-600 uppercase">
                Labels
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {task.labels.map((label) => (
                  <span
                    key={label}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="card p-4">
            <label className="text-xs font-semibold text-gray-600 uppercase">
              Timeline
            </label>
            <div className="mt-3 space-y-2 text-xs text-gray-600">
              <p>Created: {new Date(task.createdAt).toLocaleDateString()}</p>
              <p>Updated: {new Date(task.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task History Section */}
      {task && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <History size={24} />
            Task History
          </h2>

          {taskHistory.length > 0 ? (
            <div className="space-y-4">
              {taskHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="card p-4 border-l-4 border-blue-600"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 text-xs font-bold flex items-center justify-center">
                        {entry.userAvatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {entry.userName}
                        </p>
                        <p className="text-sm text-gray-700">
                          {entry.displayText}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-gray-600">
                        {entry.date}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                        <Clock size={12} />
                        {entry.time}
                      </p>
                    </div>
                  </div>

                  {entry.field && entry.oldValue && entry.newValue && (
                    <div className="mt-3 bg-gray-50 p-3 rounded text-sm text-gray-700">
                      <span className="line-through text-red-600">
                        {entry.oldValue}
                      </span>
                      <span className="mx-2">→</span>
                      <span className="font-semibold text-green-600">
                        {entry.newValue}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <p className="text-gray-500">
                No history yet. Make changes to see activity here.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditModal && editedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Edit Task</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  value={editedTask.title}
                  onChange={(e) =>
                    setEditedTask({ ...editedTask, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={editedTask.description}
                  onChange={(e) =>
                    setEditedTask({
                      ...editedTask,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={editedTask.status}
                    onChange={(e) =>
                      setEditedTask({
                        ...editedTask,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  >
                    <option value="TODO">TODO</option>
                    <option value="In Progress">In Progress</option>
                    <option value="In Review">In Review</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={editedTask.priority}
                    onChange={(e) =>
                      setEditedTask({
                        ...editedTask,
                        priority: e.target.value as any,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (editedTask && task && user) {
                    // Record history for changed fields
                    if (editedTask.status !== task.status) {
                      TaskHistoryService.addHistoryEntry(
                        task.id,
                        user.id,
                        user.name,
                        user.avatar,
                        "updated",
                        "status",
                        task.status,
                        editedTask.status,
                      );
                    }
                    if (editedTask.priority !== task.priority) {
                      TaskHistoryService.addHistoryEntry(
                        task.id,
                        user.id,
                        user.name,
                        user.avatar,
                        "updated",
                        "priority",
                        task.priority,
                        editedTask.priority,
                      );
                    }
                    if (editedTask.title !== task.title) {
                      TaskHistoryService.addHistoryEntry(
                        task.id,
                        user.id,
                        user.name,
                        user.avatar,
                        "updated",
                        "title",
                        task.title,
                        editedTask.title,
                      );
                    }
                    if (editedTask.description !== task.description) {
                      TaskHistoryService.addHistoryEntry(
                        task.id,
                        user.id,
                        user.name,
                        user.avatar,
                        "updated",
                        "description",
                      );
                    }
                  }
                  alert("Task updated: " + editedTask.title);
                  setShowEditModal(false);
                }}
                className="flex-1 btn-primary"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Task Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Delete Task</h2>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-2">
                Are you sure you want to delete this task?
              </p>
              <p className="text-gray-600 text-sm">
                <strong>{task?.title}</strong>
              </p>
              <p className="text-red-600 text-sm mt-4">
                This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Task deleted: " + task?.title);
                  navigate("/tasks");
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
