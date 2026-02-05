import React from 'react';
import { Task } from '../data/mockData';
import { Flag, MessageSquare, Calendar } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const priorityColors = {
    Critical: 'text-red-600 bg-red-50',
    High: 'text-orange-600 bg-orange-50',
    Medium: 'text-yellow-600 bg-yellow-50',
    Low: 'text-green-600 bg-green-50',
  };

  const statusColors = {
    'TODO': 'bg-gray-100 text-gray-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'In Review': 'bg-purple-100 text-purple-800',
    'Done': 'bg-green-100 text-green-800',
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Done';

  return (
    <div
      onClick={onClick}
      className="card p-4 hover:shadow-md transition-shadow cursor-pointer space-y-3"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600">
            {task.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{task.project.key}</p>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ml-2 ${priorityColors[task.priority]}`}
        >
          <Flag size={12} className="inline mr-1" />
          {task.priority}
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
          {task.status}
        </span>
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">
            {task.assignee.avatar}
          </div>
          <span className="text-xs text-gray-600">{task.assignee.name.split(' ')[0]}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-2">
        <div className="flex items-center gap-4">
          <span
            className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 font-semibold' : ''}`}
          >
            <Calendar size={14} />
            {formatDate(task.dueDate)}
          </span>
          {task.comments && task.comments > 0 && (
            <span className="flex items-center gap-1">
              <MessageSquare size={14} />
              {task.comments}
            </span>
          )}
        </div>
      </div>

      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {task.labels.slice(0, 3).map((label) => (
            <span key={label} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
              {label}
            </span>
          ))}
          {task.labels.length > 3 && (
            <span className="px-2 py-1 text-gray-500 text-xs">+{task.labels.length - 3} more</span>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskCard;
